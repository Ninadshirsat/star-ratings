import Rating from "./components/Rating";

const App = () => {
  return (
    <div>
      <Rating
        heading="how do you feel about React"
        feedBackMessages={[
          "Hate it",
          "Dislike it",
          "Meh",
          "Like it",
          "Love it",
        ]}
      />
    </div>
  );
};

export default App;
