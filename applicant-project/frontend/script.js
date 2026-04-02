document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    phone: phone.value,
    aadhaar: aadhaar.value,
    firstName: firstName.value,
    lastName: lastName.value,
    fatherName: fatherName.value,
    gender: gender.value,
    dob: dob.value,
    maritalStatus: maritalStatus.value,
    community: community.value,
    caste: caste.value,
    education: education.value,
    permanentAddress: permanentAddress.value,
    currentAddress: currentAddress.value,
    district: district.value,
    pincode: pincode.value
  };

  await fetch("http://localhost:5000/api/users/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  alert("Data saved successfully!");
});
