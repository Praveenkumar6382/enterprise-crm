const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const { graphqlHTTP } = require("express-graphql");
const schema = require("./server/graphql/schema");
const root = require("./server/graphql/resolvers");
const billingRoutes = require("./routes/billingRoutes");


const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

/* =======================
        ROUTES
======================= */

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/company", require("./routes/companyRoutes"));
// app.use("/api/profile", require("./routes/rbacProfileRoutes"));
app.use("/api/rbac", require("./routes/rbacRoutes"));
app.use("/api/leads", require("./routes/leadRoutes"));
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/test", require("./routes/emailTestRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/activities", require("./routes/activityRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/billing",billingRoutes);
/* =======================
        GRAPHQL
======================= */

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

/* =======================
        ROOT
======================= */

app.get("/", (req, res) => {
  res.send("CRM API Running");
});

/* =======================
        SERVER START
======================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});