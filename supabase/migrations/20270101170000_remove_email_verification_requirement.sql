-- OYL: email verification is not required for any Aetheria eligibility tier.
-- Supabase Auth email confirmation must also be disabled in the hosted project settings.
update public.eligibility_rules
set
  tiers = (
    select jsonb_agg(
      case
        when jsonb_typeof(tier.value) = 'object'
          then jsonb_set(tier.value, '{requireVerifiedEmail}', 'false'::jsonb, true)
        else tier.value
      end
      order by tier.ordinality
    )
    from jsonb_array_elements(public.eligibility_rules.tiers) with ordinality as tier(value, ordinality)
  ),
  updated_at = now()
where id = 'default';
