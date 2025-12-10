import http from "@/utils/http.utils";

class UserService {
  static async getAllUsers() {
    const response = await http().get("/users");
    return response.data.users;
  }

  static async getUser(id: number) {
    const response = await http().get(`/users/${id}`);
    return response.data;
  }
}

export default UserService;
