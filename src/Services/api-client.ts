import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "43d684b8eb4f4f78919f94a3cc9fa659",
  },
});
