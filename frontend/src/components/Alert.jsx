// const [alert, setAlert] = useState({ open: false, message: '', severity: 'success' });


// <Snackbar
//   open={alert.open}
//   autoHideDuration={3000}
//   onClose={() => setAlert({ ...alert, open: false })}
// >
//   <Alert severity={alert.severity} onClose={() => setAlert({ ...alert, open: false })}>
//     {alert.message}
//   </Alert>
// </Snackbar>


// const handleSubmit = async () => {
//     try {
//       await axios.post(`http://localhost:5002/coursecontent/add/${courseId}`, { sections }, {
//         headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
//       });
//       setAlert({ open: true, message: 'Course content added successfully!', severity: 'success' });
//       navigate(`/gotocourse/${courseId}`);
//     } catch (err) {
//       console.error('Failed to add course content:', err);
//       setAlert({ open: true, message: 'Failed to add content', severity: 'error' });
//     }
//   };
  
