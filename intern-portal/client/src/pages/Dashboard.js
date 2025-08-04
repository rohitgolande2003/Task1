import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
  Box,
  Typography,
  Grid,
  Paper,
  CircularProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Card,
  CardContent,
  CardHeader,
  Avatar,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Assignment as TaskIcon,
  CheckCircle as CompletedIcon,
  Pending as PendingIcon,
  Error as OverdueIcon,
  Person as PersonIcon,
  Notifications as NotificationsIcon,
  Event as EventIcon,
} from '@mui/icons-material';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    overdueTasks: 0,
  });
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        // Fetch tasks for the current user
        const tasksResponse = await axios.get('http://localhost:5000/api/tasks', {
          headers: {
            'x-auth-token': token,
          },
        });

        const tasks = tasksResponse.data;
        
        // Calculate statistics
        const completed = tasks.filter(task => task.status === 'completed').length;
        const pending = tasks.filter(task => task.status === 'pending' || task.status === 'in-progress').length;
        const overdue = tasks.filter(task => 
          (task.status === 'pending' || task.status === 'in-progress') && 
          new Date(task.dueDate) < new Date()
        ).length;

        setStats({
          totalTasks: tasks.length,
          completedTasks: completed,
          pendingTasks: pending,
          overdueTasks: overdue,
        });

        // Get recent tasks (last 5)
        const sortedTasks = [...tasks]
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 5);
        
        setRecentTasks(sortedTasks);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data');
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const StatCard = ({ title, value, icon, color }) => (
    <Grid item xs={12} sm={6} md={3}>
      <Paper elevation={2} sx={{ p: 2, height: '100%' }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <div>
            <Typography variant="subtitle2" color="textSecondary">
              {title}
            </Typography>
            <Typography variant="h4">{value}</Typography>
          </div>
          <Avatar sx={{ bgcolor: `${color}.light`, color: `${color}.dark` }}>
            {icon}
          </Avatar>
        </Box>
      </Paper>
    </Grid>
  );

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CompletedIcon color="success" />;
      case 'in-progress':
        return <PendingIcon color="warning" />;
      case 'overdue':
        return <OverdueIcon color="error" />;
      default:
        return <TaskIcon color="action" />;
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box textAlign="center" my={4}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome back, {user?.name}!
      </Typography>
      <Typography variant="subtitle1" color="textSecondary" paragraph>
        Here's what's happening with your internship tasks.
      </Typography>

      <Box mt={4} mb={4}>
        <Grid container spacing={3}>
          <StatCard
            title="Total Tasks"
            value={stats.totalTasks}
            icon={<TaskIcon />}
            color="primary"
          />
          <StatCard
            title="Completed"
            value={stats.completedTasks}
            icon={<CompletedIcon />}
            color="success"
          />
          <StatCard
            title="In Progress"
            value={stats.pendingTasks}
            icon={<PendingIcon />}
            color="warning"
          />
          <StatCard
            title="Overdue"
            value={stats.overdueTasks}
            icon={<OverdueIcon />}
            color="error"
          />
        </Grid>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card elevation={2}>
            <CardHeader
              title="Recent Tasks"
              action={
                <Tooltip title="View all tasks">
                  <IconButton>
                    <TaskIcon />
                  </IconButton>
                </Tooltip>
              }
            />
            <Divider />
            <CardContent>
              {recentTasks.length > 0 ? (
                <List>
                  {recentTasks.map((task, index) => (
                    <React.Fragment key={task._id}>
                      {index > 0 && <Divider component="li" />}
                      <ListItem>
                        <ListItemIcon>
                          {getStatusIcon(task.status)}
                        </ListItemIcon>
                        <ListItemText
                          primary={task.title}
                          secondary={`Due: ${new Date(task.dueDate).toLocaleDateString()}`}
                        />
                      </ListItem>
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                <Box textAlign="center" py={4}>
                  <Typography variant="body1" color="textSecondary">
                    No tasks found. Get started by creating a new task!
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardHeader
              avatar={
                <Avatar>
                  <PersonIcon />
                </Avatar>
              }
              title={`${user?.name}`}
              subheader={user?.role === 'admin' ? 'Administrator' : 'Intern'}
            />
            <Divider />
            <CardContent>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <EventIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Member Since"
                    secondary={new Date(user?.createdAt).toLocaleDateString()}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TaskIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Tasks Completed"
                    secondary={`${stats.completedTasks} of ${stats.totalTasks}`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <NotificationsIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Department"
                    secondary={user?.department || 'Not specified'}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
