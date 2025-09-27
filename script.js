const menuItem = document.getElementById("menu-item");
const imgs = { img: "foodImg.jpg" };
async function getMenu() {
  let res = await fetch(
    "https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json"
  );

  let data = await res.json();

  return data;
}

function takeOrder(menu) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      let orderItems = [];

      for (let i = 0; i < 3; i++) {
        let randomIndex = Math.floor(Math.random() * menu.length);
        orderItems.push(menu[randomIndex]);
      }
      
      res({ order: orderItems });
    }, 1000);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  getMenu()
    .then((data) => {
      data.forEach((element) => {
        let { name, price, imgSrc } = element;
        let div = document.createElement("div");
        let img = document.createElement("img");
        let h3 = document.createElement("h3");
        let p = document.createElement("p");

        img.src = imgs.img;
        h3.innerHTML = name;
        p.innerHTML = `$${price}`;
        div.appendChild(img);
        div.appendChild(h3);
        div.appendChild(p);

        menuItem.appendChild(div);
      });
      return data;
    })
    .then((menu) => {
      takeOrder(menu).then((order) => {console.log(order)});
    });
});
