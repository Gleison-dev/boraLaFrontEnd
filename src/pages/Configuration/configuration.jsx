import icon_instagram from "../../assets/icon_instagram.png";
import icon_whatsapp from "../../assets/icon_whatsapp.png";
import { AuthContext } from "../../context/AuthContext";
import icon_email from "../../assets/icon_email.png";
import Input from "../../components/Input/input";
import { api } from "../../services/api";
import { useContext, useEffect, useState } from "react";

export default function Configuration() {
  const [loadingPassword, setLoadingPassword] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [messageEmail, setMessageEmail] = useState("");
  const [messagePassword, setMessagePassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const { user, token } = useContext(AuthContext);
  const [newEmail, setNewEmail] = useState("");

  const handleNewEmail = async () => {
    try {
      setLoadingEmail(true);
      const response = await api.patch(
        `/editEmail?id=${user.id}`,
        {
          newEmail,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setMessageEmail(response.data.user);
      setLoadingEmail(false);
    } catch (error) {
      setLoadingEmail(false);
      const message =
        error.response?.data?.message || "Erro ao alterar o e-mail.";
      return setMessageEmail(message);
    } finally {
      setTimeout(() => {
        setNewEmail("");
        setMessageEmail("");
      }, 3000);
    }
  };

  const handleNewPassword = async () => {
    try {
      setLoadingPassword(true);
      const response = await api.patch(
        `/editPassword?id=${user.id}`,
        {
          newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setMessagePassword(response.data.user);
      setLoadingPassword(false);
    } catch (error) {
      setLoadingPassword(false);
      const message =
        error.response?.data?.message || "Erro ao alterar o e-mail.";
      setMessagePassword(message);
    } finally {
      setTimeout(() => {
        setNewPassword("");
        setMessagePassword("");
      }, 3000);
    }
  };
  return (
    <>
      <section className="w-399 h-screen p-10 bg-creme">
        <div className="flex flex-col justify-center items-center h-full">
          <div className="w-125 p-6 rounded-2xl shadow-xl">
            <div>
              <h1 className="text-4xl">Configurações</h1>
            </div>
            <hr className="border-gray-400 mt-3" />
            <div className="flex gap-5 items-center mt-3">
              <div className="w-20 h-20 rounded-full bg-azul-marinho"></div>
              <div>
                <p>
                  {user?.name} {user?.last_name}
                </p>
                <p className="text-gray-500">{user?.email}</p>
              </div>
            </div>
            <div className="flex flex-col gap-5 mt-5">
              <div>
                <label>Novo e-mail</label> <br />
                <Input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="Insira o seu novo e-mail"
                />
                {loadingEmail ? (
                  <button
                    onClick={handleNewEmail}
                    className="w-22 h-8 ml-2 rounded-lg text-creme bg-azul-marinho"
                  >
                    Alterando...
                  </button>
                ) : (
                  <button
                    onClick={handleNewEmail}
                    className="w-22 h-8 ml-2 rounded-lg text-creme bg-azul-marinho"
                  >
                    Alterar
                  </button>
                )}
                <p className="w-60 mt-1 p-1 rounded-md underline text-sm text-azul-marinho">
                  <strong>{messageEmail}</strong>
                </p>
              </div>
              <div>
                <label>Nova senha</label> <br />
                <Input
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Insira sua nova senha"
                />
                {loadingPassword ? (
                  <button
                    onClick={handleNewPassword}
                    className="w-22 h-8 ml-2 rounded-lg text-creme bg-azul-marinho"
                  >
                    Alterando...
                  </button>
                ) : (
                  <button
                    onClick={handleNewPassword}
                    className="w-22 h-8 ml-2 rounded-lg text-creme bg-azul-marinho"
                  >
                    Alterar
                  </button>
                )}
                <p className="w-60 mt-1 p-1 rounded-md underline text-sm text-azul-marinho">
                  <strong>{messagePassword}</strong>
                </p>
              </div>
            </div>
            <div className="mt-10">
              <div>
                <p>Precisa de ajuda? Entre em contato conosco!</p>
              </div>
              <div className="flex gap-5">
                <img
                  className="cursor-pointer"
                  src={icon_instagram}
                  alt="Ícone do instagram"
                />
                <img
                  className="cursor-pointer"
                  src={icon_whatsapp}
                  alt="Ícone do whatsapp"
                />
                <img
                  className="cursor-pointer"
                  src={icon_email}
                  alt="Ícone do e-mail"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
