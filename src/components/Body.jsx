import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";
import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import Shimmer from "./Shimmer";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);
  const onlineStatus = useOnlineStatus();
  const { loggedInUser, setUserName } = useContext(UserContext);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://corsproxy.io/?url=" +
          encodeURIComponent(
            "https://www.swiggy.com/dapi/restaurants/list/v5?lat=25.6039168&lng=85.1360248",
          ),
      );

      // const res = await fetch(
      //   "https://www.swiggy.com/dapi/restaurants/list/v5?lat=25.6039168&lng=85.1360248",
      // );

      const json = await res.json();

      const data =
        json?.data?.cards
          ?.map((c) => c?.card?.card?.gridElements?.infoWithStyle?.restaurants)
          ?.find((arr) => Array.isArray(arr)) || [];

      setRestaurants(data);
      setFiltered(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- FILTERS ---------------- */

  const filterAll = () => {
    setFiltered(restaurants);
    setActiveFilter("all");
    setSearchText("");
  };

  const filterTopRated = () => {
    setFiltered(restaurants.filter((r) => r.info.avgRating > 4));
    setActiveFilter("topRated");
  };

  const filterFastDelivery = () => {
    setFiltered(restaurants.filter((r) => r.info.sla?.deliveryTime < 30));
    setActiveFilter("fast");
  };

  const handleSearch = () => {
    const result = restaurants.filter((r) =>
      r.info.name.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFiltered(result);
    setActiveFilter("search");
  };

  /* ---------------- STATES ---------------- */

  if (!onlineStatus) {
    return (
      <div className="h-screen flex items-center justify-center">
        <h1 className="text-xl font-semibold">
          You are offline. Please check internet.
        </h1>
      </div>
    );
  }

  if (loading) return <Shimmer />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* -------- HERO + SEARCH -------- */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Discover Restaurants Near You
        </h1>

        <div className="flex max-w-xl mx-auto gap-2 mt-4">
          <input
            className="flex-1 border rounded-md px-4 py-2"
            placeholder="Search restaurants..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-4 rounded-md"
          >
            Search
          </button>
        </div>
      </div>

      {/* -------- FILTERS -------- */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={filterAll}
          className="btn bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          All
        </button>
        <button
          onClick={filterTopRated}
          className="btn bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md  "
        >
          Top Rated
        </button>
        <button
          onClick={filterFastDelivery}
          className="btn bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md"
        >
          Fast Delivery
        </button>

        {/* {loggedInUser && (
          <input
            value={loggedInUser}
            onChange={(e) => setUserName(e.target.value)}
            className="border px-3 py-1 rounded-md"
          />
        )} */}
      </div>

      {/* -------- RESTAURANTS GRID -------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((res) => (
          <Link key={res.info.id} to={`/restaurants/${res.info.id}`}>
            {res.info.promoted ? (
              <RestaurantCardPromoted resData={res.info} />
            ) : (
              <RestaurantCard resData={res.info} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
