import React from "react";
import { notificationImages } from "../constants";
import { notification1 } from "../assets";

const Notification = ({ className, title }) => {
  return (
    <div
      className={`${
        className || ""
      } flex items-center p-4 pr-6 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl gap-5`}
    >
      <img
        src={notification1}
        className="rounded-xl"
        width={62}
        height={62}
        alt=""
      />
      <div className="flex-1">
        <h6 className="mb-1 font-semibold text-base">{title}</h6>
        <div className="flex items-center  justify-center ">
          <ul className="flex -m-0.5 mr-3">
            {notificationImages.map((img, index) => (
              <li
                className="flex gap-1 h-6 w-6 rounded-full border-2 border-n-12 overflow-hidden"
                key={index}
              >
                <img
                  src={img}
                  alt="NotificationImg"
                  className="w-full"
                  width={20}
                  height={20}
                />
              </li>
            ))}
          </ul>
          <div className="body-2 text-n-13">1 min ago</div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
