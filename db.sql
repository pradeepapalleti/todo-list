create database todo;

use todo;

create table todoitems(
ID INT PRIMARY KEY auto_increment,
item varchar(100),
completed boolean default false
);

select * from todoitems;