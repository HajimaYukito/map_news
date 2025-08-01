 const checkLogin = () => {
   if (localStorage.getItem('token')) {//localStorageはブラウザ内にある保存領域のこと
     return true//localStorage.getItem()はWeb Storage APIのメソッド
   }//オブジェクトや配列を保存したい場合は JSON.stringify() を使います。
   return false
 }
