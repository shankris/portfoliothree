export function buildForm(schema) {
  const form = document.getElementById("dynamicForm");
  if (!form) return;

  form.innerHTML = "";

  schema.fields.forEach((field) => {
    const wrapper = document.createElement("div");
    wrapper.className = "formGroup";

    const fieldId = `field-${field.id}`;

    /* ---------- GROUP LABEL ---------- */
    if (field.type === "radio" || field.type === "checkbox") {
      const groupLabel = document.createElement("label");
      groupLabel.className = "";
      groupLabel.innerText = field.label;
      wrapper.appendChild(groupLabel);
    } else {
      const label = document.createElement("label");
      label.setAttribute("for", fieldId);
      label.innerText = field.label;
      wrapper.appendChild(label);
    }

    switch (field.type) {
      case "text":
        wrapper.innerHTML += `
          <input
            type="text"
            id="${fieldId}"
            name="${field.id}"
            placeholder="${field.placeholder || ""}"
            ${field.required ? "required" : ""}
          />
        `;
        break;

      case "textarea":
        wrapper.innerHTML += `
          <textarea
            id="${fieldId}"
            name="${field.id}"
            placeholder="${field.placeholder || ""}"
          ></textarea>
        `;
        break;

      case "radio":
        field.options.forEach((opt, index) => {
          const radioId = `${fieldId}-${index}`;

          wrapper.innerHTML += `
      <div class="optionItem">
        <input
          type="radio"
          id="${radioId}"
          name="${field.id}"
          value="${opt.value}"
          ${field.required ? "required" : ""}
        />
        <label class="optionLabel" for="${radioId}">
          ${opt.label}
        </label>
      </div>
    `;
        });
        break;

      case "checkbox":
        field.options.forEach((opt, index) => {
          const checkboxId = `${fieldId}-${index}`;

          wrapper.innerHTML += `
      <div class="optionItem">
        <input
          type="checkbox"
          id="${checkboxId}"
          name="${field.id}"
          value="${opt.value}"
        />
        <label class="optionLabel" for="${checkboxId}">
          ${opt.label}
        </label>
      </div>
    `;
        });
        break;

      case "select":
        wrapper.innerHTML += `
          <select
            id="${fieldId}"
            name="${field.id}"
            ${field.required ? "required" : ""}
          >
            <option value="">Select</option>
            ${field.options.map((opt) => `<option value="${opt.value}">${opt.label}</option>`).join("")}
          </select>
        `;
        break;
    }

    form.appendChild(wrapper);
  });
}
