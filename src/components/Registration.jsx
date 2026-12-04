import registrationData from "../mockData/registrationData";

export const RegistrationLeft = ({ cta, header }) => (
  <div className="left_container_reg">
    <p className="cta_reg">{cta}</p>
    <h3 className="content_reg">{header}</h3>
  </div>
);

export const RegistrationButton = ({ button: { title, href } }) => (
  <a href={href}>
    <button className="cta_buttons__start">{title}</button>
  </a>
);

const Registration = () => {
  const { cta, header, button } = registrationData;

  return (
    <>
      <RegistrationLeft cta={cta} header={header} />
      <RegistrationButton button={button} />
    </>
  );
};

export default Registration;