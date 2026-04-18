const Button = ({ children, handler, type }) => {
  const style =
    type === "danger"
      ? "bg-red-500 text-white px-3 py-2 rounded shadow"
      : "bg-blue-500 text-white px-3 py-2 rounded shadow";
  return (
    <>
      <button className={`cursor-pointer ${style}`} onClick={handler}>
        {children}
      </button>
    </>
  );
};
export default Button;
