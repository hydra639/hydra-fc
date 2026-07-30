import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
  "https://nxopyywkcgagvprlvxny.supabase.co",
  "sb_publishable_GGG56DwK9TIwk2VnqDTTng_rEM1up1j"
);

const form = document.getElementById("registrationForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Check registration status
  const { data: settings } = await supabase
    .from("tournament_settings")
    .select("registration_open")
    .eq("id", 1)
    .single();

  if (!settings.registration_open) {
    alert("🔴 Registration is CLOSED by Admin");
    return;
  }

  // Get values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const uid = document.getElementById("uid").value.trim();
  const ign = document.getElementById("ign").value.trim();

  // Save registration
  const { error } = await supabase
    .from("registrations")
    .insert([{
      name: name,
      email: email,
      mobile_number: mobile,
      uid: uid,
      in_game_name: ign
    }]);

  if (error) {
    console.error(error);
    alert("❌ Registration Failed: " + error.message);
  } else {
    alert("✅ Registration Successful");
    form.reset();
  }
});