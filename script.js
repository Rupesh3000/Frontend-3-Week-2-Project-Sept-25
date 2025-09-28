// const imgs = { img: "foodImg.jpg" };
async function getMenu() {
  let res = await fetch(
    "https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json"
  );

  let data = await res.json();

  return data;
}

function TakeOrder(menu) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      let orderItems = [];

      for (let i = 0; i < 3; i++) {
        let randomIndex = Math.floor(Math.random() * menu.length);
        orderItems.push(menu[randomIndex]);
      }

      res({ order: orderItems });
    }, 2500);
  });
}

function orderPrep() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: false });
    }, 1500);
  });
}

function payOrder(props) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      props.paid = true;
      resolve(props);
    }, 1000);
  });
}

function thankyouFnc() {
  alert(" thank you for eating with us today!");
}

document.addEventListener("DOMContentLoaded", async () => {
  const menuContainer = document.getElementById("menu-item");

  try {
    // Fetch menu
    const menu = await getMenu();

    // Render menu cards
    menu.forEach(({ name, price, imgSrc }) => {
      const div = document.createElement("div");
      div.classList.add("card");

      const img = document.createElement("img");
      img.src = imgSrc;

      const h3 = document.createElement("h3");
      h3.textContent = name;

      const p = document.createElement("p");
      p.textContent = `$${price}`;

      div.appendChild(img);
      div.appendChild(h3);
      div.appendChild(p);

      menuContainer.appendChild(div);
    });

    // 3. Take order
    const order = await TakeOrder(menu);
    console.log("Order placed:", order);

    // 4. Prepare order
    const prepStatus = await orderPrep();
    console.log("Order prepared:", prepStatus);
    // 5. Pay status
    const payStatus = await payOrder(prepStatus);
    console.log("payment done");

    if (payStatus.paid) {
      thankyouFnc();
    }
  } catch (err) {
    console.error(err);
  }
});
