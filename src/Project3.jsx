// import React, { useState } from 'react';
// import App from './App.jsx';

// export default function Project3() {
//   const [open, setOpen] = useState(false);

//   return (
//     <div className="phone-frame">
//       {!open ? (
//         <div className="main-screen">
//           <h1>All Folders</h1>
//           <h2>This Month 📅</h2>
//           <button className="plus" onClick={() => setOpen(true)}>➕</button>
//         </div>
//       ) : (
//         <App goBack={() => setOpen(false)} />
//       )}
//     </div>
//   );
// }

import React, { useState } from 'react';
import App from './Qazaq_map/App.jsx';

export default function Project3() {
  const [open, setOpen] = useState(false);

  return (
    <div className="phone-frame">
      {!open ? (
        <div className="main-screen">
          <h1>All Folders</h1>
          <h2>This Month 📅</h2>
          <button className="plus" onClick={() => setOpen(true)}>➕</button>
        </div>
      ) : (
        <App goBack={() => setOpen(false)} />
      )}
    </div>
  );
}
