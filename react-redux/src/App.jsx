import { useDispatch, useSelector } from "react-redux";
import Counter from "./components/Counter";
import Posts from "./components/Posts";
import Stats from "./components/Stats";
import { decrement, increment } from "./features/counters/countersSlice";

const App = () => {
  const counter = useSelector((state) => state.counters);
  const dispatch = useDispatch();

  const handleIncrement = (counterId) => {
    dispatch(increment(counterId));
  };
  const handleDecrement = (counterId) => {
    dispatch(decrement(counterId));
  };

  const totalCount = counter.reduce((sum, item) => {
    return sum + item.countValue;
  }, 0);

  return (
    <>
      <div className="flex flex-col justify-center items-center p-4 mt-10">
        <h1 className="text-2xl font-semibold">Simple Counter Application</h1>
        <div className="flex flex-col gap-4">
          {counter.map((item) => (
            <Counter
              key={item.id}
              count={item.countValue}
              onIncrement={() => handleIncrement(item.id)}
              onDecrement={() => handleDecrement(item.id)}
            />
          ))}
          <Stats totalCount={totalCount} />
        </div>
        <Posts />
      </div>
    </>
  );
};
export default App;
