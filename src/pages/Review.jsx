import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Review() {
  const navigate = useNavigate();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const submitReview = () => {
    const reviews =
      JSON.parse(localStorage.getItem("reviews")) || [];

    reviews.push({
      rating,
      comment,
      date: new Date().toLocaleDateString(),
    });

    localStorage.setItem(
      "reviews",
      JSON.stringify(reviews)
    );

    navigate("/history");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">

      <div className="max-w-lg mx-auto">

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="text-center">

            <div className="w-24 h-24 bg-green-100 rounded-full mx-auto flex items-center justify-center text-4xl">
              👨
            </div>

            <h2 className="text-2xl font-bold mt-4">
              Budi Santoso
            </h2>

            <p className="text-gray-500">
              Terima kasih telah menggunakan MoveRide
            </p>

          </div>

          <div className="flex justify-center gap-3 my-6">

            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="text-4xl"
              >
                {star <= rating ? "⭐" : "☆"}
              </button>
            ))}

          </div>

          <textarea
            placeholder="Tulis pengalaman perjalanan..."
            value={comment}
            onChange={(e) =>
              setComment(e.target.value)
            }
            className="w-full border rounded-2xl p-4 h-32"
          />

          <button
            onClick={submitReview}
            disabled={rating === 0}
            className={`
              w-full mt-5 py-4 rounded-2xl text-white font-bold
              ${
                rating > 0
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-gray-400"
              }
            `}
          >
            Kirim Review
          </button>

        </div>

      </div>

    </div>
  );
}

export default Review;