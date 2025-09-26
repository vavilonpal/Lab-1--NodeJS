

class AboutController{
    // страница "О нас"
    static about(req, res) {
      res.render('about');
    }

}

module.exports  = AboutController;