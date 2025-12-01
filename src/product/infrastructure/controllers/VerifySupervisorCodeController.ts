import { Request, Response } from "express";

import { VerifySupervisorCodeUseCase } from "../../application/VerifySupervisorCodeUseCase";

export class VerifySupervisorCodeController {
  constructor(
    readonly verifySupervisorCodeUseCase: VerifySupervisorCodeUseCase
  ) {}

  async run(req: Request, res: Response) {
    const { code } = req.body;

    if (!code) {
      res.status(400).send({
        status: "error",
        data: "El código del supervisor es obligatorio",
      });
      return;
    }

    try {
      const isValid = await this.verifySupervisorCodeUseCase.run(code);

      if (!isValid) {
        res.status(401).send({
          status: "error",
          data: "El código del supervisor no es válido",
        });
        return;
      }

      res.status(200).send({
        status: "success",
        data: {
          message:
            "Código del supervisor verificado. Continúa con el registro.",
        },
      });
    } catch (error) {
      res.status(500).send({
        status: "error",
        data: "Ocurrió un error al validar el código del supervisor",
      });
    }
  }
}
