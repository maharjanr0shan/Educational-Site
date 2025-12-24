import axios from "axios";
import { base_url } from "../../utils/baseUrl";

const getBlog = async () => {
  try {
    const response = await axios.get(
      `http://localhost:3000/api/blog/all-blog`,

      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    // console.log(response.data, "response");
    if (response) {
      return response.data;
    } else {
      throw new Error(" failed to fetch blog");
    }
  } catch (error) {
    throw new Error(error.message);
  }
};
export const blogService = { getBlog };
