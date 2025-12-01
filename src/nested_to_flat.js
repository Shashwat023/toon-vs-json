// nested_to_flat.js
import fs from "fs";
import nestedUsers from "../data/db_nested.json" with { type: "json" };

function flattenUser(u) {
  const profile = u.profile || {};
  const contacts = u.contacts || {};
  const home = u.addresses?.home || {};
  const office = u.addresses?.office || {};

  return {
    id: u.id,
    first_name: u.name?.first || "",
    last_name: u.name?.last || "",
    gender: profile.gender || "",
    bio: profile.bio || "",
    roles: (profile.roles || []).join(", "),
    interests: (profile.interests || []).join(", "),
    email: contacts.email || "",
    phone: contacts.phone || "",
    home_street: home.street || "",
    home_locality: home.locality || "",
    home_city: home.city || "",
    home_state: home.state || "",
    home_pincode: home.pincode || "",
    office_street: office.street || "",
    office_locality: office.locality || "",
    office_city: office.city || "",
    office_state: office.state || "",
    office_pincode: office.pincode || ""
  };
}

const flatUsers = nestedUsers.map(flattenUser);

fs.writeFileSync(
  "./db_nested_flat.json",
  JSON.stringify(flatUsers, null, 2),
  "utf-8"
);

console.log("✅ Generated db_nested_flat.json with", flatUsers.length, "users");
