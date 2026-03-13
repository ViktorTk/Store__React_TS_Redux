import { setToken, removeToken } from "../../utils/tokenHelper";

export interface IUser {
  id: number;
  username: string;
  isAdmin: boolean;
}

export interface ILoginResponse {
  accessToken: string;
  refreshToken: string;
  user: IUser;
}

export interface IUserData {
  username: string;
  password: string;
}

// // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

export const loginAPI = async (
  userData: IUserData,
): Promise<ILoginResponse> => {
  const response = await fetch(
    "http://213.108.4.84/kindergartens-api/v2/login",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Ошибка при входе");
  }

  const data: ILoginResponse = await response.json();

  console.log("Ответ сервера:", data); // структура
  console.log("Токен:", data.accessToken);

  setToken(data.accessToken);

  return data;
};

export const logoutAPI = (): void => {
  removeToken();
};
