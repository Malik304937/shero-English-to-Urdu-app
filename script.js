async function translateToUrdu() {
  let text = document.getElementById("englishText").value;
  if (!text) return alert("Please type something!");

  try {
    let response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ur`);
    let data = await response.json();
    let urdu = data.responseData.translatedText;
    document.getElementById("urduText").value = urdu;
  } catch (err) {
    alert("Translation failed. Try again.");
  }
}
