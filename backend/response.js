const successResponse = (res, status, message, data = {}) => {
    return res.status(status).json({message,data});
  };
  
  const errorResponse = (res, status, errors) => {
    return res.status(status).json({errors});
  };
  
  export{
    successResponse,
    errorResponse,
  };
  