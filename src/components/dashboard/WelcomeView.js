import React from "react";

const WelcomeView = ({
  visible,
  saludo
}) => {
  if (!visible) {
    return null;
  }

  return (
    <>
      <h1 className="logo-center">
        SyntaxIA
      </h1>

      <h2 className="welcome-greet">
        {saludo}
      </h2>
    </>
  );
};

export default WelcomeView;