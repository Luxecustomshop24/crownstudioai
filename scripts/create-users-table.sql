-- ✨ LUXE CUSTOM SERVICES DATABASE SCHEMA ✨
-- Royal Database Architecture for Premium Design Platform
-- Created with elegance and precision for monetization success

-- 👑 USERS TABLE - The Royal Registry
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  plan VARCHAR(50) DEFAULT 'trial' CHECK (plan IN ('trial', 'pro', 'platinum')),
  tokens INTEGER DEFAULT 20, -- 🎁 20 Premium Tokens Welcome Gift
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE,
  subscription_id VARCHAR(255), -- Stripe subscription ID
  subscription_status VARCHAR(50), -- active, canceled, past_due, etc.
  subscription_expires_at TIMESTAMP WITH TIME ZONE,
  total_designs_created INTEGER DEFAULT 0,
  total_ai_generations INTEGER DEFAULT 0,
  referral_code VARCHAR(20) UNIQUE, -- For referral program
  referred_by UUID REFERENCES users(id), -- Track referrals for rewards
  lifetime_value DECIMAL(10,2) DEFAULT 0.00, -- Track customer LTV
  last_payment_date TIMESTAMP WITH TIME ZONE,
  payment_method_id VARCHAR(255), -- Stripe payment method
  billing_address JSONB, -- Store billing information
  preferences JSONB DEFAULT '{}', -- User preferences and settings
  avatar_url VARCHAR(500), -- Profile picture
  company_name VARCHAR(255), -- For business users
  industry VARCHAR(100), -- Target market segmentation
  is_verified BOOLEAN DEFAULT FALSE, -- Email verification
  is_premium_trial BOOLEAN DEFAULT TRUE, -- Track premium trial status
  trial_ends_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '14 days')
);

-- 🏆 PERFORMANCE INDEXES FOR SCALE
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_plan ON users(plan);
CREATE INDEX IF NOT EXISTS idx_users_subscription_status ON users(subscription_status);
CREATE INDEX IF NOT EXISTS idx_users_referral_code ON users(referral_code);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);

-- 🎨 DESIGNS TABLE - The Royal Gallery
CREATE TABLE IF NOT EXISTS designs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL DEFAULT 'Untitled Royal Design',
  data JSONB NOT NULL,
  thumbnail_url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_template BOOLEAN DEFAULT FALSE,
  template_category VARCHAR(100),
  tags TEXT[],
  is_public BOOLEAN DEFAULT FALSE, -- For community sharing
  likes_count INTEGER DEFAULT 0,
  views_count INTEGER DEFAULT 0,
  download_count INTEGER DEFAULT 0,
  design_type VARCHAR(50), -- social_post, presentation, logo, etc.
  dimensions JSONB, -- width, height, format
  color_palette JSONB, -- Extracted colors for search
  is_premium BOOLEAN DEFAULT FALSE, -- Premium template flag
  price DECIMAL(8,2), -- For selling designs
  revenue_generated DECIMAL(10,2) DEFAULT 0.00
);

-- 🎯 DESIGN INDEXES FOR DISCOVERY
CREATE INDEX IF NOT EXISTS idx_designs_user_id ON designs(user_id);
CREATE INDEX IF NOT EXISTS idx_designs_template ON designs(is_template);
CREATE INDEX IF NOT EXISTS idx_designs_public ON designs(is_public);
CREATE INDEX IF NOT EXISTS idx_designs_category ON designs(template_category);
CREATE INDEX IF NOT EXISTS idx_designs_type ON designs(design_type);
CREATE INDEX IF NOT EXISTS idx_designs_premium ON designs(is_premium);

-- 🤖 AI GENERATIONS TABLE - Intelligence Tracking
CREATE TABLE IF NOT EXISTS ai_generations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL CHECK (type IN ('design', 'content', 'color-palette', 'image', 'layout')),
  prompt TEXT NOT NULL,
  response JSONB,
  tokens_consumed INTEGER DEFAULT 1,
  processing_time_ms INTEGER, -- Performance tracking
  model_used VARCHAR(50) DEFAULT 'grok-3', -- Track AI model usage
  quality_rating INTEGER CHECK (quality_rating BETWEEN 1 AND 5), -- User feedback
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  cost_usd DECIMAL(6,4) DEFAULT 0.0000 -- Track AI costs for profitability
);

-- 📊 AI ANALYTICS INDEXES
CREATE INDEX IF NOT EXISTS idx_ai_generations_user_id ON ai_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_generations_type ON ai_generations(type);
CREATE INDEX IF NOT EXISTS idx_ai_generations_created_at ON ai_generations(created_at);
CREATE INDEX IF NOT EXISTS idx_ai_generations_model ON ai_generations(model_used);

-- 💳 PAYMENTS TABLE - Revenue Tracking
CREATE TABLE IF NOT EXISTS payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  stripe_payment_intent_id VARCHAR(255) UNIQUE,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  status VARCHAR(50) NOT NULL, -- succeeded, failed, pending, etc.
  plan_type VARCHAR(50), -- pro, platinum
  billing_period VARCHAR(20), -- monthly, yearly
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  processed_at TIMESTAMP WITH TIME ZONE,
  refunded_at TIMESTAMP WITH TIME ZONE,
  refund_amount DECIMAL(10,2) DEFAULT 0.00,
  fees DECIMAL(8,2), -- Stripe fees
  net_revenue DECIMAL(10,2), -- Amount after fees
  invoice_url VARCHAR(500),
  receipt_url VARCHAR(500)
);

-- 💰 PAYMENT INDEXES FOR REVENUE ANALYTICS
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_created_at ON payments(created_at);
CREATE INDEX IF NOT EXISTS idx_payments_plan_type ON payments(plan_type);

-- 🎯 ANALYTICS TABLE - Business Intelligence
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  event_type VARCHAR(100) NOT NULL, -- signup, login, design_created, upgrade, etc.
  event_data JSONB,
  session_id VARCHAR(255),
  ip_address INET,
  user_agent TEXT,
  referrer VARCHAR(500),
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  utm_campaign VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 📈 ANALYTICS INDEXES FOR INSIGHTS
CREATE INDEX IF NOT EXISTS idx_analytics_user_id ON analytics_events(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics_events(created_at);
CREATE INDEX IF NOT EXISTS idx_analytics_utm_source ON analytics_events(utm_source);

-- 🏅 REFERRALS TABLE - Growth Engine
CREATE TABLE IF NOT EXISTS referrals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  referrer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  referred_id UUID REFERENCES users(id) ON DELETE CASCADE,
  referral_code VARCHAR(20) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'rewarded')),
  reward_amount DECIMAL(8,2), -- Reward for referrer
  reward_type VARCHAR(50), -- tokens, discount, cash
  completed_at TIMESTAMP WITH TIME ZONE,
  rewarded_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 🚀 REFERRAL INDEXES FOR GROWTH TRACKING
CREATE INDEX IF NOT EXISTS idx_referrals_referrer_id ON referrals(referrer_id);
CREATE INDEX IF NOT EXISTS idx_referrals_referred_id ON referrals(referred_id);
CREATE INDEX IF NOT EXISTS idx_referrals_code ON referrals(referral_code);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON referrals(status);

-- 📧 EMAIL CAMPAIGNS TABLE - Marketing Automation
CREATE TABLE IF NOT EXISTS email_campaigns (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  campaign_type VARCHAR(100) NOT NULL, -- welcome, upgrade_reminder, win_back, etc.
  email_template VARCHAR(100),
  sent_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  opened_at TIMESTAMP WITH TIME ZONE,
  clicked_at TIMESTAMP WITH TIME ZONE,
  converted_at TIMESTAMP WITH TIME ZONE,
  unsubscribed_at TIMESTAMP WITH TIME ZONE,
  bounce_type VARCHAR(50), -- hard, soft, none
  campaign_data JSONB
);

-- 📬 EMAIL INDEXES FOR CAMPAIGN ANALYTICS
CREATE INDEX IF NOT EXISTS idx_email_campaigns_user_id ON email_campaigns(user_id);
CREATE INDEX IF NOT EXISTS idx_email_campaigns_type ON email_campaigns(campaign_type);
CREATE INDEX IF NOT EXISTS idx_email_campaigns_sent_at ON email_campaigns(sent_at);

-- 🎨 PREMIUM ASSETS TABLE - Monetization Content
CREATE TABLE IF NOT EXISTS premium_assets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100), -- fonts, graphics, templates, etc.
  subcategory VARCHAR(100),
  file_url VARCHAR(500),
  thumbnail_url VARCHAR(500),
  file_size INTEGER, -- in bytes
  file_format VARCHAR(20),
  tags TEXT[],
  price DECIMAL(8,2), -- Individual asset price
  required_plan VARCHAR(50) CHECK (required_plan IN ('free', 'pro', 'platinum')),
  download_count INTEGER DEFAULT 0,
  rating DECIMAL(3,2) DEFAULT 0.00,
  rating_count INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES users(id), -- For user-generated content
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 💎 PREMIUM ASSET INDEXES
CREATE INDEX IF NOT EXISTS idx_premium_assets_category ON premium_assets(category);
CREATE INDEX IF NOT EXISTS idx_premium_assets_plan ON premium_assets(required_plan);
CREATE INDEX IF NOT EXISTS idx_premium_assets_featured ON premium_assets(is_featured);
CREATE INDEX IF NOT EXISTS idx_premium_assets_rating ON premium_assets(rating);

-- 🏆 SUCCESS METRICS VIEW - Executive Dashboard
CREATE OR REPLACE VIEW revenue_metrics AS
SELECT 
  DATE_TRUNC('month', created_at) as month,
  COUNT(*) as total_payments,
  SUM(amount) as gross_revenue,
  SUM(net_revenue) as net_revenue,
  AVG(amount) as avg_order_value,
  COUNT(DISTINCT user_id) as paying_customers
FROM payments 
WHERE status = 'succeeded'
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month DESC;

-- 📊 USER GROWTH VIEW - Growth Metrics
CREATE OR REPLACE VIEW user_growth_metrics AS
SELECT 
  DATE_TRUNC('day', created_at) as date,
  COUNT(*) as new_signups,
  COUNT(*) FILTER (WHERE plan = 'pro') as pro_signups,
  COUNT(*) FILTER (WHERE plan = 'platinum') as platinum_signups,
  SUM(COUNT(*)) OVER (ORDER BY DATE_TRUNC('day', created_at)) as cumulative_users
FROM users
GROUP BY DATE_TRUNC('day', created_at)
ORDER BY date DESC;

-- 🎯 CONVERSION FUNNEL VIEW - Optimization Insights
CREATE OR REPLACE VIEW conversion_funnel AS
SELECT 
  COUNT(*) as total_signups,
  COUNT(*) FILTER (WHERE total_designs_created > 0) as activated_users,
  COUNT(*) FILTER (WHERE plan IN ('pro', 'platinum')) as converted_users,
  ROUND(
    (COUNT(*) FILTER (WHERE total_designs_created > 0)::DECIMAL / COUNT(*)) * 100, 2
  ) as activation_rate,
  ROUND(
    (COUNT(*) FILTER (WHERE plan IN ('pro', 'platinum'))::DECIMAL / COUNT(*)) * 100, 2
  ) as conversion_rate
FROM users;

-- 💫 LUXURY COMMENTS FOR DOCUMENTATION
COMMENT ON TABLE users IS '👑 Royal user registry with premium subscription tracking';
COMMENT ON TABLE designs IS '🎨 Luxury design gallery with monetization features';
COMMENT ON TABLE ai_generations IS '🤖 AI intelligence tracking for cost optimization';
COMMENT ON TABLE payments IS '💳 Revenue engine with detailed financial tracking';
COMMENT ON TABLE analytics_events IS '📊 Business intelligence for growth optimization';
COMMENT ON TABLE referrals IS '🚀 Viral growth engine with reward system';
COMMENT ON TABLE premium_assets IS '💎 Premium content library for monetization';

-- 🎉 DATABASE READY FOR LUXURY LAUNCH! 🎉
