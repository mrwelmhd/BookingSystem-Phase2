async function onSubmit(event) {
  event.preventDefault();
  const submitter = event.submitter;
  const actionValue = submitter && submitter.value ? submitter.value : "create";

  const payload = {
    action: actionValue,
    // THE FIX: Trim strings to ensure meaningful data
    resourceName: document.getElementById("resourceName")?.value.trim() ?? "",
    resourceDescription: document.getElementById("resourceDescription")?.value.trim() ?? "",
    resourceAvailable: document.getElementById("resourceAvailable")?.value ?? "",
    resourcePrice: document.getElementById("resourcePrice")?.value ?? "",
    resourcePriceUnit: document.getElementById("resourcePriceUnit")?.value ?? ""
  };

  console.log("Sending Clean Payload:", payload);

  try {
    const response = await fetch("https://httpbin.org/post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    console.log("Success:", data.json);
  } catch (err) {
    console.error("Error:", err);
  }
}