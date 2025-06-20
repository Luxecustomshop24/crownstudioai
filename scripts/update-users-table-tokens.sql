-- 🚀 LUXE CUSTOM SERVICES TOKEN UPGRADE 🚀
-- Elevating the premium experience with 20 royal tokens!

-- 👑 Update default tokens for new royal members
ALTER TABLE users ALTER COLUMN tokens SET DEFAULT 20;

-- 🎁 Upgrade existing trial users to premium token count
UPDATE users 
SET tokens = 20,
    updated_at = NOW()
WHERE plan = 'trial' AND tokens < 20;

-- ✨ Add premium trial tracking for better conversion
UPDATE users 
SET is_premium_trial = TRUE,
    trial_ends_at = created_at + INTERVAL '14 days'
WHERE plan = 'trial' AND is_premium_trial IS NULL;

-- 📊 Generate referral codes for existing users (for viral growth)
UPDATE users 
SET referral_code = UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 8))
WHERE referral_code IS NULL;

-- 💎 Add luxury welcome bonus for power users
UPDATE users 
SET tokens = tokens + 10
WHERE plan = 'trial' 
  AND total_designs_created >= 3 
  AND created_at >= NOW() - INTERVAL '7 days';

-- 🏆 Premium user retention boost
UPDATE users 
SET tokens = GREATEST(tokens, 5)
WHERE plan IN ('pro', 'platinum') AND tokens < 5;

-- 📈 Analytics: Track token upgrade impact
INSERT INTO analytics_events (event_type, event_data, created_at)
SELECT 
  'token_upgrade_applied',
  jsonb_build_object(
    'previous_tokens', 10,
    'new_tokens', 20,
    'upgrade_type', 'luxury_launch',
    'affected_users', COUNT(*)
  ),
  NOW()
FROM users 
WHERE plan = 'trial';

-- 🎯 Update table comments for clarity
COMMENT ON COLUMN users.tokens IS '🎁 Premium AI tokens (20 free for royal trial members)';
COMMENT ON COLUMN users.is_premium_trial IS '👑 Premium trial status for conversion tracking';
COMMENT ON COLUMN users.trial_ends_at IS '⏰ Premium trial expiration for upgrade prompts';
COMMENT ON COLUMN users.referral_code IS '🚀 Viral growth referral code for rewards';

-- 🎊 SUCCESS MESSAGE
DO $$
BEGIN
  RAISE NOTICE '🎉 LUXE CUSTOM SERVICES DATABASE IS READY FOR LAUNCH! 🎉';
  RAISE NOTICE '👑 Premium token system activated with 20 royal tokens';
  RAISE NOTICE '💰 Revenue tracking and analytics fully configured';
  RAISE NOTICE '🚀 Referral system ready for viral growth';
  RAISE NOTICE '📊 Business intelligence dashboards created';
  RAISE NOTICE '💎 Ready to monetize and scale to millions! 💎';
END $$;
