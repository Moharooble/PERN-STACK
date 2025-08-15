import { useEffect, useState } from "react";


function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:4000/api/products');
        const result = await response.json();
        if (response.ok) {
          setData(result.data || []);
          setLoading(false);

          // console.log('Data fetched successfully:', result);
        } else {
          console.error('Failed to fetch data:', result);
          setData([]);
          setLoading(false);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setData([]);
        setLoading(false);
      }
    };

    fetchData();
  }, [  ]);

  console.log('Data:', data);

  return (
    <div className="">
      { data.length > 0 ? (
       
          data.map((item, index) => (
            <div key={index} className="p-4 border-b">
              <h2 className="text-xl font-bold">{item.name}</h2>
              <p className="text-gray-700">{item.price}</p>
            </div>
          )
        ) 
        )
        : (
          <div className="text-center p-4">
            <p className="text-gray-500">Loading...</p>
          </div>
        )
       
      }
    </div>
  )
}

export default App
