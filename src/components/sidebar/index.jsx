import React from "react";
import "./style.css";
import { assets } from "../../assets/assets";

export default function Sidebar() {
  const chatList = ["what is react", "hello world "];

  return (
    <div className="sidebar">
      <div className="sidebar-top">
        <div className="menu">
          <img className="img-icon" src={assets.menu_icon} />
        </div>

        <div className="new-chat">
          <img className="img-icon" src={assets.plus_icon} />
          <span>New chat</span>
        </div>
        <div className="recent">
          <div className="recent-title">Recent</div>
          <div className="recent-list">
            {chatList.map((chat) => {
              return (
                <div className="recent-chat-item">
                  <img className="img-icon" src={assets.message_icon} />{" "}
                  <span>{chat}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-bottom-item">
          {" "}
          <img className="img-icon" src={assets.question_icon} />{" "}
          <span>Help</span>
        </div>
        <div className="sidebar-bottom-item">
          {" "}
          <img className="img-icon" src={assets.history_icon} />{" "}
          <span>Activity</span>
        </div>
        <div className="sidebar-bottom-item">
          {" "}
          <img className="img-icon" src={assets.setting_icon} />{" "}
          <span>Settings</span>
        </div>
      </div>
    </div>
  );
}
