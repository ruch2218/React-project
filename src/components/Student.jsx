function Student(props) {
  return (
    <div className="max-w-sm bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition">

      <img
        src={props.photo}
        alt={props.name}
        className="w-28 h-28 rounded-full mx-auto border-4 border-blue-500"
      />

      <h2 className="text-2xl font-bold mt-4">
        {props.name}
      </h2>

      <p className="text-gray-600">
        {props.email}
      </p>

      <p className="mt-3">
        <span className="font-semibold">Branch:</span> {props.branch}
      </p>

    </div>
  );
}

export default Student;