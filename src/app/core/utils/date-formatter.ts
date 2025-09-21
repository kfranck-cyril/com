



export class DateFormatter{
   
   static  formatDateYYYYMMDD(date:Date){

        const year = date.getFullYear().toString();
        let month = (date.getMonth() + 1).toString();
        let day = date.getDate().toString();
        if ( date.getMonth() + 1 < 10) {
          month = '0' + month;
        }
        if ( date.getDate() < 10) {
          day = '0' + day;
        }
        return year + '-' + month + '-' + day;
      }
}