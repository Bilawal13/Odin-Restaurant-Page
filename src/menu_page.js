export default function loadMenuPage() {
    const main = document.querySelector("#mainContent");
    main.innerHTML = ""; // Clear current content

    // 1. Create Menu Page Wrapper
    const menuPage = document.createElement("div");
    menuPage.id = "menuPage";

    // 2. Create Header (Title + Button)
    const menuHeader = document.createElement("div");
    menuHeader.id = "menuHeader";

    const title = document.createElement("h1");
    title.textContent = "OUR MENU";

    const addItemBtn = document.createElement("button");
    addItemBtn.id = "addItem";
    addItemBtn.textContent = "Add Item";

    menuHeader.append(title, addItemBtn);

    // 3. Create the Dialog (Modal)
    const dialog = document.createElement("dialog");
    dialog.id = "itemModal";

    const form = document.createElement("form");
    form.method = "dialog";
    form.id = "itemForm";

    const modalTitle = document.createElement("h3");
    modalTitle.textContent = "Add New Item";

    // Helper function to create input groups
    const createInputGroup = (labelText, inputId, inputType) => {
        const group = document.createElement("div");
        group.className = "input-group";

        const label = document.createElement("label");
        label.setAttribute("for", inputId);
        label.textContent = labelText;

        const input = document.createElement("input");
        input.type = inputType;
        input.id = inputId;
        input.required = true;

        group.append(label, input);
        return group;
    };

    const nameGroup = createInputGroup("Item Name", "itemName", "text");
    const priceGroup = createInputGroup("Price (SR)", "itemPrice", "number");

    // Modal Buttons
    const buttonContainer = document.createElement("div");
    buttonContainer.className = "modal-buttons";

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.id = "closeModal";
    cancelBtn.textContent = "Cancel";

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.id = "submitItem";
    submitBtn.textContent = "Add to Menu";

    buttonContainer.append(cancelBtn, submitBtn);
    form.append(modalTitle, nameGroup, priceGroup, buttonContainer);
    dialog.appendChild(form);

    // 4. Create Menu Items Container
    const menuItems = document.createElement("div");
    menuItems.id = "menuItems";

    // 5. Append everything to Main
    menuPage.append(menuHeader, dialog, menuItems);
    main.appendChild(menuPage);

    // 6. Re-attach the logic for opening/closing/submitting
    setupMenuLogic(dialog, addItemBtn, cancelBtn, submitBtn, menuItems);
}

function setupMenuLogic(dialog, openBtn, closeBtn, submitBtn, container) {
    openBtn.addEventListener("click", () => dialog.showModal());
    closeBtn.addEventListener("click", () => dialog.close());

    submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const name = document.querySelector("#itemName").value;
        const price = document.querySelector("#itemPrice").value;

        if (name && price) {
            const card = document.createElement("div");
            card.className = "menu-card";
            card.innerHTML = `<h3>${name}</h3><p>SR ${price}</p>`;
            container.appendChild(card);

            document.querySelector("#itemForm").reset();
            dialog.close();
        }
    });
}