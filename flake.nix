{
  description = "Zetesis: personal mathematical research laboratory";
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.05";
  outputs = { self, nixpkgs }: {
    devShells = nixpkgs.lib.genAttrs [ "x86_64-linux" "aarch64-linux" ] (system:
      let pkgs = import nixpkgs { inherit system; };
      in {
        default = pkgs.mkShell {
          packages = with pkgs; [ git gh bash coreutils findutils gnugrep gawk jq rustc cargo elan pandoc ];
        };
      });
  };
}
