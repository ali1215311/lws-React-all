const Stats = ({ totalCount }) => {
  return (
    <>
      <div className="flex flex-col justify-center items-center gap-2 bg-white w-96 p-8">
        <p className="text-2xl">Total count: {totalCount}</p>
      </div>
    </>
  );
};
export default Stats;
