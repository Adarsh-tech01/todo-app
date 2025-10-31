import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import { useState } from "react";

const App = () => {
  const [todo, setTodo] = useState({ task: "" });
  const [todoList, setTodoList] = useState([]);

  const handleChange = (todoName, todoValue) => {
    setTodo({ ...todo, [todoName]: todoValue });
  };
  // console.log(todo)
  const handleClick = () => {
    if (todo.task === "") {
      alert("Please enter todo");
    } else {
      setTodoList([
        ...todoList,
        {
          id: todoList.length + 1,
          task: todo.task,
          status: "complete",
        },
      ]);
      setTodo({ task: "" });
    }
  };

  return (
    <>
      <Box
        sx={{
          backgroundImage:
            "linear-gradient(45deg,  #f0d508ff, #3b3b27ff, #0769aaff, #f0d508ff, #3b3b27ff, #0769aaff)",
          m: 0,
          height: "100vh",
        }}
      >
        <Box
          maxWidth={300}
          sx={{
            margin: "auto",
            backgroundImage:
              "linear-gradient(-45deg,  #f0d508ff, #3b3b27ff, #0769aaff, #f0d508ff, #3b3b27ff, #0769aaff)",
            p: 5,
            borderRadius: "10px",
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              color: "black",
              backgroundImage: "linear-gradient(60deg, #68b800ff, #E22200, #0044ffff, #FF6633)",
              WebkitBackgroundClip:"text",
              backgroundClip: 'text',
              WebkitTextFillColor:'transparent',
              display: "flex",
              justifyContent: "center",
              py: 2,
            }}
          >
            Todo App
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 8, sm: 8, lg: 8 }}>
              <TextField
                variant="outlined"
                placeholder="Enter your todo"
                label="Enter your todo"
                name="task"
                size="small"
                value={todo.task}
                fullWidth
                onChange={(e) => handleChange(e.target.name, e.target.value)}
                sx={{
                  borderColor: "black",
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Button
                variant="contained"
                sx={{ margin: "auto" }}
                onClick={handleClick}
              >
                Add
              </Button>
            </Grid>
          </Grid>

          {todoList.length === 0 ? (
            <Typography
              variant="h4"
              sx={{
                fontWeight: 799,
                display: "flex",
                justifyContent: "center",
                my: 2,
              }}
            >
              {" "}
              Please Add Todo
            </Typography>
          ) : (
            todoList.map((data) => {
              return (
                <div key={data.id}>
                  <Typography variant="h6" sx={{fontWeight:700,py:1}}>{data.id }. &nbsp; &nbsp; {data.task} <Button variant="contained" size="small" sx={{backgroundColor:'red',float:'right'}}>Delete</Button> </Typography> 
                </div>
              );
            })
          )}
        </Box>
      </Box>
    </>
  );
};

export default App;
