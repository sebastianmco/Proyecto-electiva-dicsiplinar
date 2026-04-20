const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  'https://hifkzelfntoepxzjdhhx.supabase.co',
 sb_publishable_FD0SuFFGrfeeGlk-Cwa05g_MJxW1j4k
)

module.exports = supabase