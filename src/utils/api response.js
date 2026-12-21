class apiresponse{
    constructor(statusCode, data, message="success"){
           this.statusCode= statusCode;
           this.data=data;
           this.message=message;
           this.success=statuscode< 400
    }
}
export {apiresponse}