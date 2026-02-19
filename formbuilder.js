const previewForm = document.getElementById("preview-form");

function addField() {
    const type = document.getElementById("field-type").value;
    const labelText = document.getElementById("field-label").value.trim();

    if (labelText === "") {
        alert("Please enter a field label");
        return;
    }

    const formGroup = document.createElement("div");
    formGroup.classList.add("form-group");

    const label = document.createElement("label");
    label.textContent = labelText;

    let input;

    if (type === "textarea") {
        input = document.createElement("textarea");
    } else {
        input = document.createElement("input");
        input.type = type;
    }

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.type = "button";
    removeBtn.classList.add("remove-btn");

    removeBtn.onclick = function() {
        formGroup.remove();
    };

    formGroup.appendChild(label);
    formGroup.appendChild(input);
    formGroup.appendChild(removeBtn);

    previewForm.appendChild(formGroup);

    document.getElementById("field-label").value = "";
}
