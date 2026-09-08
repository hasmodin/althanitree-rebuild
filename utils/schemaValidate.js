import z from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedError = z.flattenError(error);
      req.flash("errMsg", JSON.stringify(formattedError));
      return res.status(400).redirect("/admin/auths/register");
    }
  }
};
