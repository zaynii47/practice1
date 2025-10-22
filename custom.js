  const radios = document.querySelectorAll(".radio");

    radios.forEach((radio) => {
      radio.addEventListener("change", () => {
        radios.forEach((r) => {
          const span = r.parentElement.querySelector("span");
          span.style.color = r.checked ? "#9b59b6" : "#fff";
        });
      });
    });