import { Children, useState } from "react";

const owenedCars = [
  {
    id: 112233,
    category: "Compact",
    image:
      "https://ymimg1.b8cdn.com/uploads/car_model/12263/pictures/15972669/2023_Geely_Coolray_Exterior_01.jpg",
    profit: 0,
    safe_ride: 50,
    airport_transfer: 80,
    waiting_time: 2,
  },
  {
    id: 223344,
    category: "Comfort",
    image:
      "https://imgd.aeplcdn.com/1920x1080/ec/94/C0/9725/img/m/Nissan-Sunny-Right-Front-Three-Quarter-48975_ol.jpg?v=201711021421&q=80&q=80",
    profit: 0,
    safe_ride: 70,
    airport_transfer: 120,
    waiting_time: 3,
  },
  {
    id: 334455,
    category: "Levc",
    image:
      "https://cdnwp.dealerk.com/0ae46f27/uploads/sites/2/2022/03/microsoftteams-image-60-scaled.jpg",
    profit: 0,
    safe_ride: 90,
    airport_transfer: 150,
    waiting_time: 4,
  },
  {
    id: 445566,
    category: "Mercedes E",
    image:
      "https://www.mercedes-benz.com.sg/content/dam/hq/passengercars/cars/e-class/e-class-saloon-w214-pi/overview/spa-highlights/02-2025/images/mercedes-benz-e-class-w214-spa-driving-assistance-package-plus-2400x2400-02-2025.jpg?im=Resize,width=1014",
    profit: 0,
    safe_ride: 120,
    airport_transfer: 200,
    waiting_time: 5,
  },
  {
    id: 556677,
    category: "Mercedes V",
    image:
      "https://parkers-images.bauersecure.com/wp-images/17194/cut-out/mercedes_v-class_50.png",
    profit: 0,
    safe_ride: 150,
    airport_transfer: 250,
    waiting_time: 6,
  },
];

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

export default function App() {
  const [cars, setCars] = useState(owenedCars);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showAddCar, setShowAddCar] = useState(false);
  function handleShowSelectedCar(car) {
    setSelectedCar((currCar) => {
      return currCar?.id === car.id ? null : car;
    });
    setShowAddCar(false);
  }
  function handleRemoveCarCategory(id) {
    setCars((cars) => cars.filter((car) => car.id !== id));
  }
  function handleSubmitform(profit) {
    console.log(profit);
    setCars((cars) =>
      cars.map((car) =>
        car.id === selectedCar.id
          ? { ...car, profit: car.profit + profit }
          : car,
      ),
    );
  }
  function handleShowAddCategory() {
    setShowAddCar(!showAddCar);
    setSelectedCar(null);
  }
  function handleAddCategory(car) {
    setCars([...cars, car]);
    setShowAddCar(!showAddCar);
  }
  return (
    <>
      <Header />
      <div className="app">
        <div className="sidebar">
          <Carslist
            cars={cars}
            onSlecetedCar={handleShowSelectedCar}
            selectedCar={selectedCar}
            onRemoveSelectedCar={handleRemoveCarCategory}
          />
          <Button onClick={handleShowAddCategory}>
            {showAddCar ? "Close" : "Add Category"}
          </Button>
        </div>
        <div>
          {showAddCar && <AddCategory onAddCar={handleAddCategory} />}
          {selectedCar && (
            <FormProfitGain
              selectedCar={selectedCar}
              onSubmit={handleSubmitform}
              key={selectedCar.id}
            />
          )}
        </div>
      </div>
    </>
  );
}
function Header() {
  return (
    <header className="header">
      <h1>🚗 Car Rental</h1>
    </header>
  );
}
function Carslist({ cars, onSlecetedCar, selectedCar, onRemoveSelectedCar }) {
  return (
    <ul>
      {cars.map((car) => (
        <Car
          car={car}
          key={car.id}
          onSlecetedCar={onSlecetedCar}
          selectedCar={selectedCar}
          onRemoveSelectedCar={onRemoveSelectedCar}
        />
      ))}
    </ul>
  );
}
function Car({ car, onSlecetedCar, selectedCar, onRemoveSelectedCar }) {
  function handleSelectedCar() {
    onSlecetedCar(car);
  }
  function handleRemoveCar() {
    onRemoveSelectedCar(car.id);
  }
  return (
    <li className={selectedCar?.id === car.id ? "selected" : ""}>
      <img src={car.image} alt={car.category} />
      <h3>{car.category}</h3>
      <p>
        <span
          style={{ fontSize: "15px", color: "#ff922b", fontWeight: "bold" }}
        >
          Profit:
        </span>{" "}
        {car.profit}
      </p>
      <Button onClick={handleSelectedCar}>
        {selectedCar?.id === car.id ? "Close" : "Select"}
      </Button>

      <Button onClick={handleRemoveCar}>Remove</Button>
    </li>
  );
}
function FormProfitGain({ selectedCar, onSubmit }) {
  const [trip, setTrip] = useState("safe_ride");
  const profitGain = Number(selectedCar[trip]);
  const [waitingTime, setWaitingTime] = useState("");
  const waitingTimeGain = Number(waitingTime * selectedCar.waiting_time);
  const totalGain = profitGain + waitingTimeGain;
  function handleSubmit(e) {
    e.preventDefault();

    onSubmit(totalGain);
  }
  return (
    <form className="form_profit_gain" onSubmit={handleSubmit}>
      <h2>🚗Category: {selectedCar.category}</h2>
      <label>💼Trip type</label>
      <select value={trip} onChange={(e) => setTrip(e.target.value)}>
        <option value="safe_ride">Safe ride</option>
        <option value="airport_transfer">Airport transfer</option>
      </select>

      <label>💰Profit gain</label>
      <input type="text" value={profitGain} disabled />

      <label>🕐Witing time</label>
      <input
        type="text"
        value={waitingTime}
        onChange={(e) => setWaitingTime(e.target.value)}
      />

      <label>💰Waiting time gain</label>
      <input type="text" disabled value={waitingTimeGain} />

      <label>💰Total gain</label>
      <input type="text" disabled value={totalGain} />

      <Button>Submit</Button>
    </form>
  );
}

function AddCategory({ onAddCar }) {
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [safeRide, setSafeRide] = useState("");
  const [airportTransfer, setAirportTransfer] = useState("");
  const [waitingTime, setWaitingTime] = useState("");
  function handleAddCategory(e) {
    e.preventDefault();
    const id = crypto.randomUUID();
    const newCar = {
      category,
      image,
      id,
      profit: 0,
      safe_ride: safeRide,
      airport_transfer: airportTransfer,
      waiting_time: waitingTime,
    };
    console.log(newCar);
    onAddCar(newCar);
    setCategory("");
    setImage("");
    setSafeRide("");
    setAirportTransfer("");
    setWaitingTime("");
  }
  return (
    <form className="form-add-car">
      <h2>🚕Add Category</h2>
      <label>🚗Category name</label>
      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <label>👀Image</label>
      <input
        type="text"
        placeholder="Enter image url"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <label>😎Safe ride profit</label>
      <input
        type="text"
        placeholder="Enter safe ride profit"
        value={safeRide}
        onChange={(e) => setSafeRide(Number(e.target.value))}
      />

      <label>✈Airport transfer profit</label>
      <input
        type="text"
        placeholder="Enter airprot transfer profit"
        value={airportTransfer}
        onChange={(e) => setAirportTransfer(Number(e.target.value))}
      />

      <label>🕐Profit per waiting time</label>
      <input
        type="text"
        placeholder="Enter profit per waiting time"
        value={waitingTime}
        onChange={(e) => setWaitingTime(Number(e.target.value))}
      />

      <Button onClick={handleAddCategory}>Add Car</Button>
    </form>
  );
}
