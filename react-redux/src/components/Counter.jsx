import Button from "./Button";
import Count from "./Count";

const Counter = ({ count, onIncrement, onDecrement }) => {
  return (
    <>
      <div className="flex flex-col justify-center items-center gap-2 bg-white w-96 p-8">
        <Count count={count} />
        <div className="flex gap-4">
          <Button handler={onIncrement}>Increment</Button>
          <Button type={"danger"} handler={onDecrement}>
            Decrement
          </Button>
        </div>
      </div>
    </>
  );
};
export default Counter;
