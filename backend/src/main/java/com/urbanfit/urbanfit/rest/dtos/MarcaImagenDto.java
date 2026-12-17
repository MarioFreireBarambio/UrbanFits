package com.urbanfit.urbanfit.rest.dtos;



	public class MarcaImagenDto {

		private Long marcaId;
		private String path;
		private String type;
		private byte[] image;
	
		public MarcaImagenDto(Long marcaId, String path, String type, byte[] image) {
			this.marcaId = marcaId;
			this.path = path;
			this.type = type;
			this.image = image;
		}
	
		public Long getMarcaId() {
			return marcaId;
		}
	
		public void setMarcaId(Long marcaId) {
			this.marcaId = marcaId;
		}
	
		public String getPath() {
			return path;
		}
	
		public void setPath(String path) {
			this.path = path;
		}
	
		public String getType() {
			return type;
		}
	
		public void setType(String type) {
			this.type = type;
		}
	
		public byte[] getImage() {
			return image;
		}
	
		public void setImage(byte[] image) {
			this.image = image;
		}
	}
	

