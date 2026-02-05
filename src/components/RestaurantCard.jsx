import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/UserContext";

const RestaurantCard = (props) => {
  const { resData } = props;
  const { loggedInUser } = useContext(UserContext);

  const {
    cloudinaryImageId,
    name,
    avgRating,
    cuisines,
    costForTwo,
    sla,
    areaName
  } = resData?.info || resData || {};

  return (
    <div className="w-64 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden cursor-pointer border border-gray-100">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          alt={name}
          src={CDN_URL + cloudinaryImageId}
          // onError={(e) => {
          //   e.target.src = "https://via.placeholder.com/300x200/f3f4f6/374151?text=Food+Image";
          // }}
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-semibold px-2 py-1 rounded">
          {areaName}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-lg mb-1 truncate">{name}</h3>
        
        <div className="flex items-center gap-2 mb-2">
          <div className={`flex items-center gap-1 px-2 py-1 rounded text-white text-sm font-bold ${avgRating >= 4 ? 'bg-green-600' : avgRating >= 3.5 ? 'bg-yellow-500' : 'bg-orange-500'}`}>
            ⭐ {avgRating || "New"}
          </div>
          <span className="text-gray-400">•</span>
          <span className="text-gray-600">{sla?.deliveryTime || "30"} min</span>
        </div>

        <p className="text-gray-500 text-sm mb-3 line-clamp-2 min-h-[40px]">
          {cuisines?.join(", ")}
        </p>

        <div className="flex justify-between items-center border-t border-gray-100 pt-3">
          <span className="font-semibold text-gray-800">
            {costForTwo ? (typeof costForTwo === 'string' ? costForTwo : `₹${costForTwo/100}`) : "₹400"}
          </span>
          {loggedInUser && (
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              👤 {loggedInUser}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// Minimal Promoted Label
export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="relative">
        <span className="absolute top-4 left-4 z-10 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          PROMOTED
        </span>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;