import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import * as api from "../../api/index.js";

import {
  Button,
  Typography,
  Container,
  Grid,
  Paper,
  Chip,
} from "@material-ui/core";

import ArrowBack from "@material-ui/icons/NavigateBeforeTwoTone";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import LocalShippingIcon from "@material-ui/icons/LocalShipping";
import CancelIcon from "@material-ui/icons/Cancel";
import PlaylistAddCheckIcon from "@material-ui/icons/PlaylistAddCheck";

import { makeStyles } from "@material-ui/core/styles";
import { Skeleton } from "@material-ui/lab";

const useStyles = makeStyles((theme) => ({
  rootContainer: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(8),
  },

  pageHeader: {
    display: "flex",
    alignItems: "center",
    marginBottom: theme.spacing(4),
    borderBottom: "1px solid #e0e0e0",
    paddingBottom: theme.spacing(2),
  },

  pageTitle: {
    fontWeight: 800,
    color: "#051025",
    marginLeft: theme.spacing(2),
  },

  backBtn: {
    color: "#546e7a",
    textTransform: "none",
    fontWeight: 600,
    "&:hover": {
      backgroundColor: "transparent",
      color: "#051025",
    },
  },

  orderCard: {
    marginBottom: theme.spacing(3),
    borderRadius: "16px",
    border: "1px solid #f0f0f0",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    overflow: "hidden",
    transition: "transform 0.2s",
    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    },
  },

  cardHeader: {
    backgroundColor: "#f8f9fa",
    padding: theme.spacing(2),
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #e0e0e0",
  },

  orderId: {
    fontWeight: 700,
    color: "#37474f",
    fontSize: "0.9rem",
  },

  dateText: {
    color: "#78909c",
    fontSize: "0.85rem",
  },

  cardContent: {
    padding: theme.spacing(3),
  },

  productTitle: {
    fontWeight: 800,
    fontSize: "1.2rem",
    color: "#051025",
    marginBottom: theme.spacing(1),
  },

  detailRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: theme.spacing(1),
    borderBottom: "1px dashed #e0e0e0",
    paddingBottom: theme.spacing(1),
  },

  label: {
    color: "#78909c",
    fontSize: "0.9rem",
    fontWeight: 500,
  },

  value: {
    color: "#051025",
    fontWeight: 600,
    fontSize: "0.95rem",
  },

  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: theme.spacing(2),
    paddingTop: theme.spacing(2),
    borderTop: "2px solid #e0e0e0",
  },

  totalAmount: {
    color: "#2e7d32",
    fontWeight: 800,
    fontSize: "1.2rem",
  },

  cardActions: {
    backgroundColor: "#ffffff",
    padding: theme.spacing(2),
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    borderTop: "1px solid #f0f0f0",
  },

  actionBtn: {
    borderRadius: "20px",
    textTransform: "none",
    fontWeight: 700,
    boxShadow: "none",
  },

  acceptBtn: {
    backgroundColor: "#051025",
    color: "#fff",
    "&:hover": {
      backgroundColor: "#2962ff",
    },
  },

  declineBtn: {
    borderColor: "#d32f2f",
    color: "#d32f2f",
    "&:hover": {
      backgroundColor: "#ffebee",
    },
  },

  dispatchBtn: {
    backgroundColor: "#2962ff",
    color: "#fff",
    "&:hover": {
      backgroundColor: "#1565c0",
    },
  },

  statusChip: {
    fontWeight: 700,
    fontSize: "0.75rem",
    height: "24px",
  },

  statusPending: {
    backgroundColor: "#fff3e0",
    color: "#ef6c00",
  },

  statusProcess: {
    backgroundColor: "#e3f2fd",
    color: "#1565c0",
  },

  statusDispatched: {
    backgroundColor: "#e8f5e9",
    color: "#2e7d32",
  },
}));

const DataOrder = () => {
  const classes = useStyles();
  const history = useHistory();

  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCompany, setIsCompany] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const user = JSON.parse(localStorage.getItem("profile"));
      if (user?.result?.isCompany) setIsCompany(true);

      const res = await api.getOrder();
      const orders = Array.isArray(res.data)
        ? res.data
        : res.data?.data || [];

      setList(orders);
    } catch (err) {
      console.log(err);
      setList([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => history.push("/");

  const doOperation = async (row, flag) => {
    try {
      const id = row?.orderData?._id;
      const status = row?.orderData?.status?.toLowerCase();

      if (!id || !status) return;

      if (status === "pending" && flag) await api.acceptOrder(id);
      else if (status === "pending" && !flag) await api.declineOrder(id);
      else if (status === "inprocess") await api.dispatchOrder(id);

      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  const getStatusChip = (status) => {
    const s = status?.toLowerCase();

    if (s === "pending") {
      return (
        <Chip
          label="Pending Approval"
          className={`${classes.statusChip} ${classes.statusPending}`}
        />
      );
    }

    if (s === "inprocess") {
      return (
        <Chip
          label="Processing"
          icon={<PlaylistAddCheckIcon style={{ fontSize: 16 }} />}
          className={`${classes.statusChip} ${classes.statusProcess}`}
        />
      );
    }

    if (s === "dispatched") {
      return (
        <Chip
          label="Dispatched"
          icon={<CheckCircleIcon style={{ fontSize: 16 }} />}
          className={`${classes.statusChip} ${classes.statusDispatched}`}
        />
      );
    }

    return <Chip label={status || "Unknown"} size="small" />;
  };

  return (
    <Container maxWidth="md" className={classes.rootContainer}>
      <div className={classes.pageHeader}>
        <Button
          startIcon={<ArrowBack />}
          onClick={handleClick}
          className={classes.backBtn}
        >
          Back
        </Button>

        <Typography variant="h5" className={classes.pageTitle}>
          Order Management
        </Typography>
      </div>

      {loading ? (
        [1, 2, 3].map((i) => (
          <Skeleton
            key={i}
            height={200}
            style={{ marginBottom: 20, borderRadius: 16 }}
          />
        ))
      ) : (
        list.map((row, index) => {
          const o = row.orderData || {};
          const p = row.productData || {};
          const c = row.companyData || {};

          return (
            <Paper key={index} className={classes.orderCard} elevation={0}>
              <div className={classes.cardHeader}>
                <div>
                  <Typography className={classes.orderId}>
                    ORDER #
                    {o._id?.substring(0, 8)?.toUpperCase() || "N/A"}
                  </Typography>

                  <Typography className={classes.dateText}>
                    {o.date
                      ? new Date(o.date).toLocaleString()
                      : "-"}
                  </Typography>
                </div>

                {getStatusChip(o.status)}
              </div>

              <div className={classes.cardContent}>
                <Typography className={classes.productTitle}>
                  {p.name || "-"}
                </Typography>

                <Grid container spacing={4}>
                  <Grid item xs={12} sm={6}>
                    <div className={classes.detailRow}>
                      <span className={classes.label}>Seller</span>
                      <span className={classes.value}>
                        {c.name || "-"}
                      </span>
                    </div>

                    <div className={classes.detailRow}>
                      <span className={classes.label}>
                        Customer Name
                      </span>
                      <span className={classes.value}>
                        {o.fullName || "-"}
                      </span>
                    </div>

                    <div className={classes.detailRow}>
                      <span className={classes.label}>
                        Contact No.
                      </span>
                      <span className={classes.value}>
                        {o.phone || "-"}
                      </span>
                    </div>

                    <div className={classes.detailRow}>
                    <span className={classes.label}>Transport Address</span>
                    <span className={classes.value}>
                        {o.transport || "-"}
                    </span>
                    </div>

                    <div className={classes.detailRow}>
                      <span className={classes.label}>City</span>
                      <span className={classes.value}>
                        {o.city || "-"}
                      </span>
                    </div>

                    <div className={classes.detailRow}>
                      <span className={classes.label}>State</span>
                      <span className={classes.value}>
                        {o.state || "-"}
                      </span>
                    </div>

                    <div className={classes.detailRow}>
                      <span className={classes.label}>Quantity</span>
                      <span className={classes.value}>
                        x {o.quantity ?? "-"}
                      </span>
                    </div>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <div className={classes.detailRow}>
                      <span className={classes.label}>
                        Unit Price
                      </span>
                      <span className={classes.value}>
                        Rs. {p.price ?? "-"}
                      </span>
                    </div>

                    <div className={classes.totalRow}>
                      <span className={classes.label}>TOTAL</span>
                      <span className={classes.totalAmount}>
                        Rs. {o.amount ?? "-"}
                      </span>
                    </div>
                  </Grid>
                </Grid>
              </div>

              {isCompany && (
                <div className={classes.cardActions}>
                  {o.status?.toLowerCase() === "pending" && (
                    <>
                      <Button
                        variant="outlined"
                        startIcon={<CancelIcon />}
                        className={`${classes.actionBtn} ${classes.declineBtn}`}
                        onClick={() => doOperation(row, false)}
                      >
                        Decline
                      </Button>

                      <Button
                        variant="contained"
                        startIcon={<CheckCircleIcon />}
                        className={`${classes.actionBtn} ${classes.acceptBtn}`}
                        onClick={() => doOperation(row, true)}
                      >
                        Accept Order
                      </Button>
                    </>
                  )}

                  {o.status?.toLowerCase() === "inprocess" && (
                    <Button
                      variant="contained"
                      startIcon={<LocalShippingIcon />}
                      className={`${classes.actionBtn} ${classes.dispatchBtn}`}
                      onClick={() => doOperation(row, true)}
                    >
                      Dispatch Order
                    </Button>
                  )}

                  {o.status?.toLowerCase() === "dispatched" && (
                    <Button disabled className={classes.actionBtn}>
                      Completed
                    </Button>
                  )}
                </div>
              )}
            </Paper>
          );
        })
      )}

      {!loading && list.length === 0 && (
        <div style={{ textAlign: "center", marginTop: 50, color: "#90a4ae" }}>
          <Typography variant="h6">No orders found.</Typography>
        </div>
      )}
    </Container>
  );
};

export default DataOrder;
