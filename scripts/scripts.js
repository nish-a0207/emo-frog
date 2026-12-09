/* WRITE YOUR JS HERE... YOU MAY REQUIRE MORE THAN ONE JS FILE. IF SO SAVE IT SEPARATELY IN THE SCRIPTS DIRECTORY */
/* WRITE YOUR JS HERE... YOU MAY REQUIRE MORE THAN ONE JS FILE. IF SO SAVE IT SEPARATELY IN THE SCRIPTS DIRECTORY */
/* const frogImage = document.querySelector("#default-frog img");
const skinColors = document.querySelector("#skin-colors");
*/

const frogBase = document.querySelector("#frog-base");
const skinColors = document.querySelector("#skin-colors");

skinColors.addEventListener("change", (event) => {
  const selectedColor = event.target;

  if (selectedColor.matches('input[type="radio"][name="skin-color"]')) {
    if (selectedColor.dataset.image) {
      frogBase.src = selectedColor.dataset.image;
      frogBase.hidden = false;
    } else {
      frogBase.hidden = true;
    }
  }
});
const frogPattern = document.querySelector("#frog-pattern");
const skinPatterns = document.querySelector("#skin-patterns");

skinPatterns.addEventListener("change", (event) => {
  const selectedPattern = event.target;

  if (selectedPattern.matches('input[type="radio"][name="skin-pattern"]')) {
    if (selectedPattern.dataset.image) {
      frogPattern.src = selectedPattern.dataset.image;
      frogPattern.hidden = false;
    } else {
      frogPattern.hidden = true;
    }
  }
});


const frogHair = document.querySelector("#frog-hair");
const hairStyles = document.querySelector("#hair-styles");

hairStyles.addEventListener("change", (event) => {
  const selectedStyle = event.target;

  if (selectedStyle.matches('input[type="radio"][name="hair-style"]')) {
    if (selectedStyle.dataset.image) {
      frogHair.src = selectedStyle.dataset.image;
      frogHair.hidden = false;
    } else {
      frogHair.hidden = true;
    }
  }
});


const frogClothes = document.querySelector("#frog-clothes");
const Clothes = document.querySelector("#clothes");

Clothes.addEventListener("change", (event) => {
  const selectedClothes = event.target;

  if (selectedClothes.matches('input[type="radio"][name="clothes"]')) {
    if (selectedClothes.dataset.image) {
      frogClothes.src = selectedClothes.dataset.image;
      frogClothes.hidden = false;
    } else {
      frogClothes.hidden = true;
    }
  }
});


const frogNeckAccessory = document.querySelector("#frog-neck-accessory");
const neckAccessories = document.querySelector("#neck-accessories");

neckAccessories.addEventListener("change", (event) => {
  const selectedAccessory = event.target;

  if (selectedAccessory.matches('input[type="radio"][name="neck-accessory"]')) {
    if (selectedAccessory.dataset.image) {
      frogNeckAccessory.src = selectedAccessory.dataset.image;
      frogNeckAccessory.hidden = false;
    } else {
      frogNeckAccessory.hidden = true;
    }
  }
});


const frogNosePiercing = document.querySelector("#frog-nose-piercing");
const nosePiercings = document.querySelector("#nose-piercings");

nosePiercings.addEventListener("change", (event) => {
  const selectedPiercing = event.target;

  if (selectedPiercing.matches('input[type="radio"][name="nose-piercing"]')) {
    if (selectedPiercing.dataset.image) {
      frogNosePiercing.src = selectedPiercing.dataset.image;
      frogNosePiercing.hidden = false;
    } else {
      frogNosePiercing.hidden = true;
    }
  }
});


const frogLipPiercing = document.querySelector("#frog-lip-piercing");
const lipPiercings = document.querySelector("#lip-piercings");

lipPiercings.addEventListener("change", (event) => {
  const selectedPiercing = event.target;

  if (selectedPiercing.matches('input[type="radio"][name="lip-piercing"]')) {
    if (selectedPiercing.dataset.image) {
      frogLipPiercing.src = selectedPiercing.dataset.image;
      frogLipPiercing.hidden = false;
    } else {
      frogLipPiercing.hidden = true;
    }
  }
});

const frogTonguePiercing = document.querySelector("#frog-tongue-piercing");
const tonguePiercings = document.querySelector("#tongue-piercings");

tonguePiercings.addEventListener("change", (event) => {
  const selectedPiercing = event.target;

  if (selectedPiercing.matches('input[type="radio"][name="tongue"]')) {
    if (selectedPiercing.dataset.image) {
      frogTonguePiercing.src = selectedPiercing.dataset.image;
      frogTonguePiercing.hidden = false;
    } else {
      frogTonguePiercing.hidden = true;
    }
  }
});


const frogDermalPiercing = document.querySelector("#frog-dermal-piercing");
const dermalPiercings = document.querySelector("#dermal-piercings");

dermalPiercings.addEventListener("change", (event) => {
  const selectedPiercing = event.target;

  if (selectedPiercing.matches('input[type="radio"][name="dermal-piercing"]')) {
    if (selectedPiercing.dataset.image) {
      frogDermalPiercing.src = selectedPiercing.dataset.image;
      frogDermalPiercing.hidden = false;
    } else {
      frogDermalPiercing.hidden = true;
    }
  }
});


const frogEyelashes = document.querySelector("#frog-eyelashes");
const eyelashes = document.querySelector("#eyelashes");

eyelashes.addEventListener("change", (event) => {
  const selectedPiercing = event.target;

  if (selectedPiercing.matches('input[type="radio"][name="eyelashes"]')) {
    if (selectedPiercing.dataset.image) {
      frogEyelashes.src = selectedPiercing.dataset.image;
      frogEyelashes.hidden = false;
    } else {
      frogEyelashes.hidden = true;
    }
  }
});

const downloadFrogButton = document.querySelector("#download-frog");
const downloadStatus = document.querySelector("#download-status");

downloadFrogButton.addEventListener("click", async () => {
  try {
    const layers = [...document.querySelectorAll("#default-frog .default-emo-frog")]
      .filter((layer) => !layer.hidden);
    const baseLayer = layers[0];

    if (!baseLayer) {
      throw new Error("The frog preview has no visible image layers.");
    }

    await Promise.all(layers.map((layer) => layer.decode()));

    const canvas = document.createElement("canvas");
    canvas.width = baseLayer.naturalWidth;
    canvas.height = baseLayer.naturalHeight;

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Could not create an image canvas.");
    }

    context.fillStyle = getComputedStyle(document.body).backgroundColor;
    context.fillRect(0, 0, canvas.width, canvas.height);

    layers.forEach((layer) => {
      context.drawImage(layer, 0, 0, canvas.width, canvas.height);
    });

    const downloadLink = document.createElement("a");
    downloadLink.download = "my-emo-frog.png";
    downloadLink.href = canvas.toDataURL("image/png");
    downloadLink.click();

  } catch (error) {
    console.error("Could not download the frog image:", error);
    downloadStatus.textContent = "The frog could not be downloaded. Please try again.";
  }
});
