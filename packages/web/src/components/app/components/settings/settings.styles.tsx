import {
  FormControlLabel,
  type FormControlLabelProps,
  styled,
  Switch,
  type SwitchProps,
} from "@mui/material";

export const SettingsLayout = styled("div")(({ theme: { spacing } }) => ({
  padding: spacing(3),
}));

export const SettingsSectionTitle = styled("div")(() => ({
  fontSize: "1.25rem",
  lineHeight: 1.75,
}));

export const SettingsSectionSubtitle = styled("div")(() => ({
  fontSize: "0.8rem",
}));

export const ProviderList = styled("div")(({ theme: { spacing } }) => ({
  width: "fit-content",
  display: "grid",
  gap: 16,
  marginTop: spacing(3),
}));

export const ProviderFormControlLabel = styled(
  (props: FormControlLabelProps) => <FormControlLabel {...props} />
)(({ theme: { spacing, palette } }) => ({
  padding: `${spacing(1.5)} ${spacing(2)}`,
  paddingLeft: spacing(3),
  border: `1px solid ${palette.grey[400]}`,
  borderRadius: 8,
}));

export const IOSSwitch = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 28,
  height: 18,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    padding: 0,
    margin: 2,
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(10px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: theme.palette.darkGrey[600],
        opacity: 1,
        border: 0,
        ...theme.applyStyles("dark", {
          backgroundColor: "#2ECA45",
        }),
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: 0.5,
      },
    },
    "&.Mui-focusVisible .MuiSwitch-thumb": {
      color: "#33cf4d",
      border: "6px solid #fff",
    },
    "&.Mui-disabled .MuiSwitch-thumb": {
      color: theme.palette.grey[100],
      ...theme.applyStyles("dark", {
        color: theme.palette.grey[600],
      }),
    },
  },
  "& .MuiSwitch-thumb": {
    boxSizing: "border-box",
    width: 14,
    height: 14,
  },
  "& .MuiSwitch-track": {
    borderRadius: 20,
    backgroundColor: "#E9E9EA",
    opacity: 1,
    transition: theme.transitions.create(["background-color"], {
      duration: 500,
    }),
    ...theme.applyStyles("dark", {
      backgroundColor: "#39393D",
    }),
  },
}));

export const ProviderLabel = styled("div")(() => ({
  width: 200,
  height: 40,

  "& img": {
    height: "100%",
  },
}));
