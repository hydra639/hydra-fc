import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
  "https://nxopyywkcgagvprlvxny.supabase.co",
  "sb_publishable_GGG56DwK9TIwk2VnqDTTng_rEM1up1j"
);

// =====================================
// LOAD REGISTRATION USERS
// =====================================
async function loadUsers() {
  const table = document.getElementById("userTable");
  if (!table) return;

  const { data } = await supabase
    .from("registrations")
    .select("*")
    .order("created_at", { ascending: false });

  table.innerHTML = "";

  data?.forEach(user => {
    table.innerHTML += `
      <tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.mobile_number}</td>
        <td>${user.uid}</td>
        <td>${user.in_game_name}</td>
      </tr>
    `;
  });
}

// =====================================
// REDEEM UPDATE
// =====================================
document.getElementById("addRedeemBtn")?.addEventListener("click", async () => {
  const code = document.getElementById("redeemCode").value.trim();
  const reward = document.getElementById("redeemReward").value.trim();
  const status = document.getElementById("redeemStatus").value;

  const { error } = await supabase.from("redeem_codes").insert([{
    code, reward, status
  }]);

  if (error) {
    alert("❌ Redeem update failed");
    console.error(error);
  } else {
    alert("✅ Redeem updated");
  }
});

// =====================================
// WINNER UPDATE
// =====================================
document.getElementById("addWinnerBtn")?.addEventListener("click", async () => {

  const position = document.getElementById("winnerPosition").value.trim();
  const player = document.getElementById("winnerPlayer").value.trim();
  const team = document.getElementById("winnerTeam").value.trim();
  const tournament = document.getElementById("winnerTournament").value.trim();

  const { error } = await supabase.from("tournament_winners").insert([{
    position,
    player_name: player,
    team_name: team,
    tournament_name: tournament
  }]);

  if (error) {
    alert("❌ Winner update failed");
    console.error(error);
  } else {
    alert("✅ Winner updated");
  }
});

// =====================================
// TOTS UPDATE
// =====================================
document.getElementById("uploadTots")?.addEventListener("click", async () => {

  const name = document.getElementById("playerName").value.trim();
  const rating = document.getElementById("rating").value.trim();
  const position = document.getElementById("position").value.trim();
  const file = document.getElementById("playerImage").files[0];

  if (!name || !rating || !position || !file) {
    alert("Fill all TOTS fields");
    return;
  }

  const fileName = `${Date.now()}-${file.name}`;

  // Upload image
  const { error: uploadError } = await supabase.storage
    .from("hydra-images")
    .upload(fileName, file);

  if (uploadError) {
    alert("❌ Image upload failed");
    console.error(uploadError);
    return;
  }

  // Get image URL
  const { data } = supabase.storage
    .from("hydra-images")
    .getPublicUrl(fileName);

  // Save TOTS player
  const { error: dbError } = await supabase.from("tots_updates").insert([{
    player_name: name,
    rating: parseInt(rating),
    position,
    image_url: data.publicUrl
  }]);

  if (dbError) {
    alert("❌ TOTS update failed");
    console.error(dbError);
  } else {
    alert("✅ TOTS updated successfully");
  }
});

// =====================================
// START
// =====================================
loadUsers();
// =====================================
//const statusText = document.getElementById("registrationStatus");
const toggleBtn = document.getElementById("toggleRegistrationBtn");

// Load current status
async function loadRegistrationStatus() {
  const { data, error } = await supabase
    .from("tournament_settings")
    .select("registration_open")
    .eq("id", 1)
    .single();

  if (error) {
    console.error(error);
    statusText.innerText = "❌ Failed to load status";
    return;
  }

  if (data.registration_open) {
    statusText.innerText = "🟢 Registration OPEN";
    toggleBtn.innerText = "🔴 Close Registration";
  } else {
    statusText.innerText = "🔴 Registration CLOSED";
    toggleBtn.innerText = "🟢 Open Registration";
  }
}

// Toggle ON / OFF
toggleBtn.addEventListener("click", async () => {
  // Read current value
  const { data, error } = await supabase
    .from("tournament_settings")
    .select("registration_open")
    .eq("id", 1)
    .single();

  if (error) {
    console.error(error);
    alert("❌ Cannot read current status");
    return;
  }

  const newStatus = !data.registration_open;

  // Update row
  const { error: updateError } = await supabase
    .from("tournament_settings")
    .update({ registration_open: newStatus })
    .eq("id", 1);

  if (updateError) {
    console.error(updateError);
    alert("❌ Failed to change registration status");
    return;
  }

  alert(newStatus ? "🟢 Registration OPENED" : "🔴 Registration CLOSED");

  // Refresh UI
  loadRegistrationStatus();
});

// Start
loadRegistrationStatus();