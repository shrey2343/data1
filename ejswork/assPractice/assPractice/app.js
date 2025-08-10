import express, { urlencoded } from 'express'
import db from './db.js';

const app = express();

app.use(express.json());

app.use(urlencoded({extended:true}));

app.set('view engine','ejs');

app.get('/',(req,res)=>{

    let search = req.query.search || '';
    const sortField = req.query.sortField || 'id';
    const sortOrder = req.query.sortOrder === 'asc' ? 'ASC' : 'DESC';
    let str = 'select * from users';
    let values = [];

    if(search){

        str = str + ' where name like ? or email like ?';

        values = [`%${search}%`,`%${search}%`];
    }

    str = str + ` order by ${sortField} ${sortOrder}`

    db.query(str,values,(err,result)=>{

        if(err){

            res.status(500).send(err);
        } else{

            res.render('index',{result});
        }
    })


});

app.get('/giveadd',(req,res)=>{

    res.render('add');
});

app.post('/add',(req,res)=>{

    const {name,email} = req.body;

    let str = 'insert into users(name, email) Values(?,?)';

    db.query(str,[name,email],(err,result)=>{

        if(err){

            res.status(500).send(err);
        } else{

            res.redirect('/');
        }
    })
});

app.get('/giveedit/:id',(req,res)=>{

    const id = req.params.id;
    const str = 'select * from users where id = ?';

    db.query(str,[id],(err,result)=>{

        if(err){

            throw err;
        } else{

            res.render('edit',{user: result[0]});
        }
    })
    
});

app.post('/edit/:id',(req,res)=>{

    const id = req.params.id;

    const {name,email} = req.body;


    const str = 'update users set name = ?, email = ? where id = ?';

    db.query(str,[name,email,id],(err,result)=>{

        if(err){

            throw err;
        } else{

            res.redirect('/');
        }
    })
});

app.get('/delete/:id',(req,res)=>{

    const id = req.params.id;

    const str = `delete from users where id = ${id}`;

    db.query(str,(err,result)=>{

        if(err){

            throw err;
        } else{

            res.redirect('/');
        }
    })
})

app.listen(3000,()=>{

    console.log("server started");
})