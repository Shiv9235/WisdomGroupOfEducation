import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const apiDir = path.join(rootDir, "src", "app", "api");
const backupDir = path.join(rootDir, ".hostinger-api-backup");
const outDir = path.join(rootDir, "out");

if (fs.existsSync(backupDir)) {
  throw new Error("Backup directory .hostinger-api-backup already exists. Clean it up before building.");
}

let movedApi = false;
try {
  if (fs.existsSync(apiDir)) {
    fs.renameSync(apiDir, backupDir);
    movedApi = true;
  }

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.rmSync(path.join(rootDir, ".next", "types"), {
    recursive: true,
    force: true,
  });
  fs.rmSync(path.join(rootDir, ".next", "dev", "types"), {
    recursive: true,
    force: true,
  });

  execSync("npx next build", {
    cwd: rootDir,
    stdio: "inherit",
    env: {
      ...process.env,
      HOSTINGER_STATIC_EXPORT: "1",
    },
  });

  // Add Hostinger Apache/LiteSpeed PHP API bridge and clean URL .htaccess
  fs.mkdirSync(path.join(outDir, "api"), { recursive: true });
  fs.copyFileSync(
    path.join(rootDir, "hostinger", "api-lead.php"),
    path.join(outDir, "api", "lead.php")
  );
  fs.copyFileSync(
    path.join(rootDir, "hostinger", ".htaccess"),
    path.join(outDir, ".htaccess")
  );
  console.log("Hostinger export bundle ready at:", outDir);
} finally {
  if (movedApi && fs.existsSync(backupDir)) {
    fs.renameSync(backupDir, apiDir);
  }
}
