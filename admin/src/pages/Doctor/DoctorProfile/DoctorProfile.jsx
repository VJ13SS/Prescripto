import { useContext } from "react";
import "./DoctorProfile.css";
import { DoctorContext } from "../../../context/DoctorContext";
import { AppContext } from "../../../context/AppContext";
import { useEffect } from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export default function DoctorProfile() {
  const { dToken, profileData, setProfileData, getProfileData, backendUrl } =
    useContext(DoctorContext);
  const { currency } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);

  const updateProfile = async () => {
    try {
      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available,
      };

      const {data} = await axios.post(backendUrl + '/api/doctor/update-profile',updateData,{headers:{dToken}})

      if (data.success) {
        toast.success(data.message)
        setIsEdit(false);
        getProfileData()
      }else{
        toast.error(data.message)
      }
      
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);

  return (
    profileData && (
      <div className="doctor-profile-container">
        <div className="doctor-profile-image">
          <img src={`${backendUrl}/images/${profileData.image}`} alt="" />
        </div>
        <div className="doctor-profile-details">
          {/* Doc Info -- Name,degree,experirnce */}
          <p className="doctor-profile-name">{profileData.name}</p>
          <div className="doctor-profile-degree">
            <p>
              {profileData.degree} - {profileData.speciality}
            </p>
            <button>{profileData.experience}</button>
          </div>

          {/* Doctor About */}
          <div className="doctor-profile-about">
            <span>About : </span>
            <p>{profileData.about}</p>
          </div>

          <p className="doctor-profile-fees">
            Appointment Fee :{" "}
            <span>
              {currency}{" "}
              {isEdit ? (
                <input
                  type="number"
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      fees: e.target.value,
                    }))
                  }
                  value={profileData.fees}
                />
              ) : (
                profileData.fees
              )}
            </span>
          </p>
          <div className="doctor-profile-address">
            <span>Address : </span>
            <div className="doctor-profile-address-lines">
              <p>
                {isEdit ? (
                  <input
                    type="text"
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value },
                      }))
                    }
                    value={profileData?.address.line1}
                  />
                ) : (
                  profileData.address.line1
                )}
              </p>

              <p>
                {isEdit ? (
                  <input
                    type="text"
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value },
                      }))
                    }
                    value={profileData?.address.line2}
                  />
                ) : (
                  profileData.address.line2
                )}
              </p>
            </div>
          </div>

          <div className="doctor-profile-availability">
            <input
              type="checkbox"
              name=""
              id=""
              checked={profileData.available}
              onChange={() =>
                isEdit &&
                setProfileData((prev) => ({
                  ...prev,
                  available: !prev.available,
                }))
              }
            />
            <label htmlFor="">Available</label>
          </div>

          {isEdit ? (
            <button className="doctor-profile-button" onClick={updateProfile}>
              Update Profile
            </button>
          ) : (
            <button
              className="doctor-profile-button"
              onClick={() => setIsEdit(true)}
            >
              Edit
            </button>
          )}
        </div>
      </div>
    )
  );
}
