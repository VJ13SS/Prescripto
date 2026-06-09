import { useContext, useState } from "react";
import "./MyProfile.css";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets_frontend/assets";
import axios from "axios";
import { toast } from "react-toastify";

export default function MyProfile() {
  const { userData, setUserData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(false);

  const updateUserProfileData = async () => {
    try {

      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", JSON.stringify(userData.address));
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);

      image && formData.append("image", image);

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        { headers: { token } },
      );

      if (data.success) {
        toast.success(data.message);
        await loadUserProfileData();
        setIsEdit(false);
        setImage(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message);
    }
  };
  return (
    userData && (
      <div className="MyProfile-container">
        <div className="MyProfile">
          {isEdit ? (
            <div className="image-upload-container">
              <img
                src={
                  image ? URL.createObjectURL(image) :userData.image !== ""
                      ? `${backendUrl}/images/${userData.image}` : {}
                      
                }
                alt=""
              />
              <label htmlFor="image">
                <img src={assets.upload_area} alt="" />

                <input
                  onChange={(e) => setImage(e.target.files[0])}
                  type="file"
                  name=""
                  id="image"
                  hidden
                />
              </label>
            </div>
          ) : (
            <img
              src={
                userData.image !== ""
                  ? `${backendUrl}/images/${userData.image}`
                  : `${assets.upload_area}`
              }
              alt=""
            />
          )}

          {isEdit ? (
            <input
              type="text"
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, name: e.target.value }))
              }
              value={userData.name}
            />
          ) : (
            <p style={{ fontSize: "25px", fontWeight: "bold" }}>
              {userData.name}
            </p>
          )}
          <hr />
          <div className="my-profile-contact">
            <p style={{ fontWeight: "bold" }}>CONTACT INFO</p>
            <div className="my-profile-contact-info">
              <p>Email Id: </p>

              <p>{userData.email}</p>

              <p>Phone: </p>
              {isEdit ? (
                <input
                  type="text"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  value={userData.phone}
                />
              ) : (
                <p>{userData.phone}</p>
              )}

              <p>Address: </p>
              {isEdit ? (
                <p>
                  <input
                    type="text"
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value },
                      }))
                    }
                    value={userData.address.line1}
                  />
                  <br />
                  <input
                    type="text"
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value },
                      }))
                    }
                    value={userData.address.line2}
                  />
                </p>
              ) : (
                <p>
                  {userData.address.line1} <br /> {userData.address.line2}
                </p>
              )}
            </div>
          </div>
          <div>
            <p style={{ fontWeight: "bold" }}>BASIC INFORMATION</p>
            <div className="my-profile-basic-info">
              <p>Gender: </p>
              {isEdit ? (
                <select
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, gender: e.target.value }))
                  }
                  value={userData.gender}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              ) : (
                <p>{userData.gender}</p>
              )}
              <p>Birthday: </p>
              {isEdit ? (
                <input
                  type="date"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, dob: e.target.value }))
                  }
                  value={userData.dob}
                />
              ) : (
                <p>{userData.dob}</p>
              )}
            </div>
          </div>

          {isEdit ? (
            <button onClick={updateUserProfileData}>Save Information</button>
          ) : (
            <button onClick={() => setIsEdit(true)}>Edit</button>
          )}
        </div>
      </div>
    )
  );
}
