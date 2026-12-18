import { Routes, Route, Navigate, useNavigate } from "react-router-dom"
import Login from "./AuthenticationAuthorization/Login.jsx"
import Header from './Header/Header.jsx'
import Main from './Main/Main.jsx'
import Footer from './Footer/Footer.jsx'
import { useState, useEffect } from 'react'
import { api } from '../utils/Api.js'
import { CurrentUserContext } from '../contexts/CurrentUserContext.js'
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute.jsx"
import Register from "./AuthenticationAuthorization/Register.jsx"
import * as auth from "../utils/auth.js"
import { setToken, getToken, removeToken } from "../utils/token.js"
import InfoTooltip from './Main/components/Popup/components/InfoTooltip/InfoTooltip.jsx'
import Popup from './Main/components/Popup/Popup.jsx'
import success from '../images/success.svg'
import failure from '../images/failure.svg'

export default function App() { 
  const navigate = useNavigate();

  /*
   * Popups:
  */
  const [popup, setPopup] = useState(null);

  //Popups Open/Close functions:
  const handleOpenPopup = popup => setPopup(popup);
  const handleClosePopup = () => setPopup(null);

  /* 
   * Authentication / Authorization:
  */
  const [userAccount, setUserAccount] = useState();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  const successInfoPopup = {
    title: "Success!", 
    children: <InfoTooltip 
                image={success} 
                imageAltText={"Success image."} 
                msg={"Operation succeded!"} 
                /> 
  };

  const failureInfoPopup = {
    title: "Warning!", 
    children: <InfoTooltip 
                image={failure} 
                imageAltText={"Failure image."} 
                msg={"An error has occured, please try again!"} 
                /> 
  };

  //Token Verification:
  useEffect(() => {
    const jwt = getToken();

    if (!jwt) {
      setIsAuthChecking(false);
      return;
    }

    api.getUser(jwt)
      .then(response => {
        setUserAccount(response.data.email);
        setIsLoggedIn(true);
      })
      .catch(error => {
        setIsLoggedIn(false);
        handleOpenPopup(failureInfoPopup);
        console.error(`Athentication verification failed: ${error}`);
      })
      .finally(() => setIsAuthChecking(false));
  }, []);

  //User registration:
  const handleRegistration = ({ email, password }) => auth.register(email, password)
    .then(() => {
      handleOpenPopup(successInfoPopup);
      navigate("/signin");
    })
    .catch((error) => {
      handleOpenPopup(failureInfoPopup);
      console.error(`Error: ${error}`);
    });

  //User login:
  const handleLogin = ({ email, password }) => {
    if (!email || !password) {
      return;
    }

    auth
      .authorize(email, password)
      .then((serverResponse) => {
        if (serverResponse.data) {
          setToken(serverResponse.data);
          setUserAccount(email);
          setIsLoggedIn(true);
          navigate("/");
        }
      })
      .catch((error) => {
        handleOpenPopup(failureInfoPopup);
        console.error(`Error: ${error}`);
      });
  }

  const handleLogout = () => {
    removeToken();
    navigate("/signin");
    setIsLoggedIn(false);
  }

  /*
   * User:
  */
  //Loads user data from the api for the User Context: 
  const [currentUser, setCurrentUser] = useState({});

  useEffect(() => {
    if (isLoggedIn) {
      console.info('Loading user...');

      api.getUserInfo()
        .then(userData => setCurrentUser(userData.data))
        .catch((error) => {
          handleOpenPopup(failureInfoPopup);
          console.error(`Error: ${error}`);
        });
    }
  }, [isLoggedIn]);

  function handleUpdateUser(newUserName, newUserAbout) {
    return api.setUserInfo(newUserName, newUserAbout)
      .then(newUserData => {
        setCurrentUser(newUserData.data);
        handleClosePopup();
      })
      .catch(error => {
        handleOpenPopup(failureInfoPopup);
        console.error(`An error has occurred during update! ${error}`);
      }); 
  }

  function handleUpdateAvatar(newAvatar) {
    return api.setUserAvatar(newAvatar)
      .then(newUserData => {
        setCurrentUser(newUserData.data);
        handleClosePopup();
      })
      .catch(error => {
        handleOpenPopup(failureInfoPopup);
        console.error(`An error has occurred during update! ${error}`);
      });
  }

  /*
   * Cards:
  */
  //Loads cards from the API:
  const [cards, setCards] = useState([]);
  const handlesCardsLoad = () => {
    api.getCards()
      .then(cardsData => setCards(cardsData.data))
      .catch((error) => {
        handleOpenPopup(failureInfoPopup);
        console.error(`Error: ${error}`);
      });
  }

  useEffect(() => { 
    if (isLoggedIn) {
      console.info('Loading cards...');
      handlesCardsLoad(); 
    }
  }, [isLoggedIn]);

  async function handleAddPlaceSubmit(newCardName, newCardLink) {
    try{
      await api.newCard(newCardName, newCardLink);
      handleClosePopup();
      handlesCardsLoad();
    } catch (error) {
      handleOpenPopup(failureInfoPopup);
      console.error(`Error while adding the new card: ${error}`);
    }
  }

  async function handleCardLike(cardId, isLiked) {
    try{
      isLiked
        ? await api.dislikeCard(cardId) && handlesCardsLoad()
        : await api.likeCard(cardId) && handlesCardsLoad()
    } catch (error) {
      handleOpenPopup(failureInfoPopup);
      console.error(`Error while interacting with the card: ${error}`);
    }
  } 

  async function handleCardDelete(cardId) {
    try {
      await api.deleteCard(cardId);

      setCards(previousCards =>
        previousCards.filter(card => card._id !== cardId)
      );

      handleClosePopup();

    } catch (error) {
      handleOpenPopup(failureInfoPopup);
      console.error("Error while deleting card:", error);
    }
  }
  
  if (isAuthChecking) {
    return <div>Checking authentication...</div>;
  }

  return (
    <CurrentUserContext.Provider 
      value={{ currentUser, handleUpdateUser, handleUpdateAvatar }}
    >
        <Routes>
          {
            //NONEXISTENT ROUTES:
          }
          <Route
            path="*"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Navigate to="/" replace/> 
              </ProtectedRoute>
            }
          ></Route>

          {
            //REGISTER:
          }
          <Route
            path="/signup"
            element={<Register handleRegistration={handleRegistration}/>}
          ></Route>

          {
            //LOGIN:
          }
          <Route
            path="/signin"
            element={<Login handleLogin={handleLogin}/>}
          ></Route>

          {
            //CONTENT ROUTE:
          }
          <Route 
            path="/"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <div className="page__content">
                  <Header 
                    userEmail={userAccount} 
                    isLoggedIn={isLoggedIn} 
                    handleLogout={handleLogout} 
                  />
                  <Main
                    onOpenPopup={handleOpenPopup}
                    onClosePopup={handleClosePopup}
                    popup={popup}
                    cards={cards}
                    onAddPlaceSubmit={handleAddPlaceSubmit}
                    onCardLike={handleCardLike}
                    onCardDelete={handleCardDelete}
                  />
                  <Footer />
                </div>
              </ProtectedRoute>
            }
          ></Route>
      </Routes>

      { 
        //Popups Rendering
        popup && (
            <Popup onClose={handleClosePopup} title={popup.title}>
                {popup.children}
            </Popup>
        )
      }
    </CurrentUserContext.Provider>
  )
}
