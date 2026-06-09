import { useLocation } from "react-router-dom";
import { assets } from "../../../assets_admin/assets";
import "./AddDoctor.css";
import { useContext, useState } from "react";
import { AdminContext } from "../../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

export default function AddDoctor() {
  const [docImg, setDocImg] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 Year");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("General physician");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");

  const { backendUrl, aToken } = useContext(AdminContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      if (!docImg) {
        return toast.error("Image not selected");
      }
      const formData = new FormData();
      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("experience", experience);
      formData.append("fees", Number(fees));
      formData.append("about", about);
      formData.append("speciality", speciality);
      formData.append("degree", degree);
      formData.append(
        "address",
        JSON.stringify({ line1: address1, line2: address2 }),
      );

      formData.forEach((val, key) => {
        console.log(`${key} - ${val}`);
      });

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        formData,
        { headers: { aToken } },
      ); //aToken will be converted to smalller case while reaching to backend

      if (data.success) {
        toast.success(data.message);
        setDocImg(false);
        setName("");
        setEmail("");
        setPassword("");
        setAbout("");
        setFees("");
        setAddress1("");
        setAddress2("");
        setDegree("");
        setExperience("1 Year");
        setSpeciality("General physician");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error.message);
    }
  };

  return (
    <div className="add-doctor">
      <form action="" onSubmit={onSubmitHandler}>
        <p className="title">Add Doctor</p>
        <div className="form-data">
          <div className="doctor-image-upload">
            <label htmlFor="doc-img">
              <img
                src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
                alt=""
              />
              <input
                type="file"
                name=""
                id="doc-img"
                hidden
                onChange={(e) => setDocImg(e.target.files[0])}
              />
            </label>
            <p>
              Upload Doctor <br />
              Picture
            </p>
          </div>

          <div className="doctor-details-section">
            <div className="doctor-details">
              <div className="doctor-detail">
                <p>Doctor Name</p>
                <input
                  type="text"
                  placeholder="Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="doctor-detail">
                <p>Doctor Email</p>
                <input
                  type="email"
                  placeholder="Email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="doctor-detail">
                <p>Password</p>
                <input
                  type="password"
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="doctor-detail">
                <p>Experience</p>
                <select
                  name=""
                  id=""
                  onChange={(e) => setExperience(e.target.value)}
                  value={experience}
                >
                  <option value="1 Year">1 Years</option>
                  <option value="2 Year">2 Years</option>
                  <option value="3 Year">3 Years</option>
                  <option value="4 Year">4 Years</option>
                  <option value="5 Year">5 Years</option>
                  <option value="6 Year">6 Years</option>
                  <option value="7 Year">7 Years</option>
                  <option value="8 Year">8 Years</option>
                  <option value="9 Year">9 Years</option>
                  <option value="10 Year">10 Years</option>
                </select>
              </div>
              <div className="doctor-detail">
                <p>Fees</p>
                <input
                  type="number"
                  placeholder="fees"
                  required
                  value={fees}
                  onChange={(e) => setFees(e.target.value)}
                />
              </div>
            </div>
            <div className="doctor-details">
              <div className="doctor-detail">
                <p>Speciality</p>
                <select
                  name=""
                  id=""
                  onChange={(e) => setSpeciality(e.target.value)}
                  value={speciality}
                >
                  <option value="General physician">General physician</option>
                  <option value="Gynecologist">Gynecologist</option>
                  <option value="Dermatologist">Dermatologist</option>
                  <option value="Pediatricians">Pediatricians</option>
                  <option value="Neurologist">Neurologist</option>
                  <option value="Gastroenterologist">Gastroenterologist</option>
                </select>
              </div>
              <div className="doctor-detail">
                <p>Education</p>
                <input
                  type="text"
                  placeholder="Education"
                  required
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                />
              </div>
              <div className="doctor-detail">
                <p>Address</p>
                <input
                  type="text"
                  placeholder="Address 1"
                  required
                  value={address1}
                  onChange={(e) => setAddress1(e.target.value)}
                />
                <br />
                <input
                  type="text"
                  placeholder="Address 2"
                  required
                  value={address2}
                  onChange={(e) => setAddress2(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="about-doctor">
            <p>About Doctor</p>
            <textarea
              name=""
              id=""
              placeholder="Write about Doctor"
              rows={5}
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            />
          </div>
          <button>Add Doctor</button>
        </div>
      </form>
    </div>
  );
}
