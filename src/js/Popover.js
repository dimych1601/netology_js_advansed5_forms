export default class Popover {
  constructor() {
    this._popovers = [];
  }

  showPopover(message, title, element) {
    const popoverElement = document.createElement("div");
    popoverElement.classList.add("popover");

    const id = performance.now();
    this._popovers.push({
      id,
      element: popoverElement,
    });

    popoverElement.setAttribute("id", `${id}`);

    const popoverHeader = document.createElement("h3");
    popoverHeader.classList.add("popover-header");
    popoverHeader.textContent = title;

    const popoverBody = document.createElement("div");
    popoverBody.classList.add("popover-body");
    popoverBody.textContent = message;

    const popoverArrow = document.createElement("div");
    popoverArrow.classList.add("arrow");

    popoverElement.appendChild(popoverHeader);
    popoverElement.appendChild(popoverBody);
    popoverElement.appendChild(popoverArrow);

    document.body.appendChild(popoverElement);

    const { left, top, width } = element.getBoundingClientRect();

    popoverElement.style.left =
      left + width / 2 - popoverElement.offsetWidth / 2 + "px";
    popoverElement.style.top = top - popoverElement.offsetHeight - 10 + "px";

    return id;
  }

  removePopover(id) {
    const popover = this._popovers.find((p) => p.id === id);
    if (popover) {
      popover.element.remove();
      this._popovers = this._popovers.filter((p) => p.id !== id);
    }
  }
}
